<?php
// HPRC photography contest: CCAvenue response handler. Updates the entry,
// redirects the entrant to the success page, then (after the response is sent)
// emails the confirmation and pushes the row to the contest sheet.

set_time_limit(120);
ini_set('default_socket_timeout', 30);

include('crypto.php');
require("dbconnect.php");
require("mailer.php");
require("email_templates.php");
require_once("photo_contest.php");
error_reporting(0);

$workingKey = hprc_secret('CCAVENUE_WORKING_KEY');
$encResponse = isset($_POST["encResp"]) ? $_POST["encResp"] : '';
$rcvdString = decrypt($encResponse, $workingKey);

$f = ['order_id' => '', 'tracking_id' => '', 'mer_amount' => '', 'trans_date' => '', 'bank_ref_no' => '',
      'payment_mode' => '', 'status_message' => '', 'order_status' => ''];
foreach (explode('&', (string)$rcvdString) as $pair) {
    $kv = explode('=', $pair, 2);
    if (array_key_exists($kv[0], $f)) $f[$kv[0]] = isset($kv[1]) ? $kv[1] : '';
}

$pagePath = '/events';
$entryNo = '';
$sendFor = null;

$oid = (int)$f['order_id'];
if ($oid > 0) {
    $res = $conn->query("SELECT * FROM photo_contest_entries WHERE id=$oid");
    $before = ($res && $res->num_rows > 0) ? $res->fetch_assoc() : null;

    if ($before) {
        $alreadyPaid = photo_contest_is_paid($before['order_status']);
        // Never downgrade a confirmed entry (e.g. a late failed retry).
        if (!$alreadyPaid) {
            $stmt = $conn->prepare("UPDATE photo_contest_entries SET tracking_id=?, bank_ref_no=?, payment_mode=?,
                status_message=?, order_status=?, trans_date=? WHERE id=?");
            $stmt->bind_param('ssssssi', $f['tracking_id'], $f['bank_ref_no'], $f['payment_mode'],
                $f['status_message'], $f['order_status'], $f['trans_date'], $oid);
            $stmt->execute();
        }
        $cfg = photo_contest($before['contest']);
        if ($cfg) {
            $pagePath = $cfg['pagePath'];
            $entryNo = photo_contest_entry_no($oid);
            if (!$alreadyPaid && photo_contest_is_paid($f['order_status'])) {
                $res = $conn->query("SELECT * FROM photo_contest_entries WHERE id=$oid");
                $sendFor = [$cfg, $res->fetch_assoc()];
            } elseif (!$alreadyPaid && !empty($before['email'])) {
                $sendFor = [$cfg, null, $before];
            }
        }
    }
}

header("Location: " . $pagePath . "/success?status=" . urlencode($f['order_status'])
    . '&entry_no=' . urlencode($entryNo) . '&amount=' . urlencode($f['mer_amount'])
    . '&tracking_id=' . urlencode($f['tracking_id']));

if ($sendFor) {
    if (function_exists('fastcgi_finish_request')) {
        fastcgi_finish_request();
    }
    if ($sendFor[1]) {
        photo_contest_send_confirmation($sendFor[0], $sendFor[1]);
        photo_contest_push_sheet($sendFor[0], $sendFor[1]);
    } else {
        $b = $sendFor[2];
        $html = get_failed_email_body($b['name'], $entryNo, $f['status_message'], $sendFor[0]['name']);
        send_hprc_email($b['email'], $b['name'], 'Payment Notification - ' . $sendFor[0]['name'], photo_contest_with_sponsor($html));
    }
}
exit();
