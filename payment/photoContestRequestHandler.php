<?php
// HPRC photography contest: registration handler. Saves the entry, then either
// sends the entrant to CCAvenue (payMethod=online) or records it as awaiting
// payment at the club reception (payMethod=reception). Fee, deadlines and the
// open flag come from photo_contest.php, never from the browser.

set_time_limit(120);
ini_set('default_socket_timeout', 30);

include('crypto.php');
require("dbconnect.php");
require_once("photo_contest.php");

$slug = isset($_POST['contest']) ? trim($_POST['contest']) : '';
$cfg = photo_contest($slug);
if (!$cfg) {
    http_response_code(400);
    exit('Unknown contest.');
}
if (!photo_contest_registration_open($cfg)) {
    header("Location: " . $cfg['pagePath'] . "#register");
    exit();
}

function pc_post($k, $max = 255) {
    return isset($_POST[$k]) ? mb_substr(trim((string)$_POST[$k]), 0, $max) : '';
}

$name = pc_post('name');
$age = (int)pc_post('age', 3);
$mobile = pc_post('mobile', 32);
$email = pc_post('email');
$city = pc_post('city', 128);
$occupation = pc_post('occupation', 128);
$camera = pc_post('camera');
$creditName = pc_post('creditName');
$isMember = pc_post('isMember', 3) === 'yes' ? 1 : 0;
$membershipNo = $isMember ? pc_post('membershipNo', 64) : '';
$instagram = pc_post('instagram', 128);
$guardian = pc_post('guardian');
$payMethod = pc_post('payMethod', 16) === 'reception' ? 'reception' : 'online';

$allowedDays = ['Thu 17 Dec', 'Fri 18 Dec', 'Sat 19 Dec', 'Sun 20 Dec', 'Riding hours'];
$days = [];
if (isset($_POST['days']) && is_array($_POST['days'])) {
    foreach ($_POST['days'] as $d) {
        if (in_array($d, $allowedDays, true)) $days[] = $d;
    }
}
$daysStr = implode(', ', $days);

$declared = !empty($_POST['amateur']) && !empty($_POST['rules']) && !empty($_POST['safety']);

if ($name === '' || $age < 5 || $age > 120 || strlen(photo_contest_digits($mobile)) < 10
    || !filter_var($email, FILTER_VALIDATE_EMAIL) || $city === '' || $occupation === ''
    || $camera === '' || $creditName === '' || !$declared
    || ($isMember && $membershipNo === '') || ($age < 18 && $guardian === '')) {
    error_log("PHOTO_CONTEST ($slug): rejected incomplete submission.");
    http_response_code(400);
    exit('Missing or invalid fields. Please go back and check the form.');
}

$amount = (int)$cfg['fee'];
$status = $payMethod === 'reception' ? 'Awaiting reception payment' : null;

$stmt = $conn->prepare("INSERT INTO photo_contest_entries
    (contest, name, age, mobile, email, city, occupation, camera, creditName, isMember, membershipNo,
     instagram, guardian, days, payMethod, amount, currency, order_status)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'INR',?)");
$amountStr = (string)$amount;
$stmt->bind_param('ssissssssisssssss', $slug, $name, $age, $mobile, $email, $city, $occupation, $camera,
    $creditName, $isMember, $membershipNo, $instagram, $guardian, $daysStr, $payMethod, $amountStr, $status);
if (!$stmt->execute()) {
    error_log('PHOTO_CONTEST: insert failed: ' . $stmt->error);
    http_response_code(500);
    exit('Could not save your entry. Please try again or contact HPRC.');
}
$order_id = $conn->insert_id;
$entryNo = photo_contest_entry_no($order_id);

if ($payMethod === 'reception') {
    header("Location: " . $cfg['pagePath'] . "/success?status=reception&entry_no=" . urlencode($entryNo)
        . "&amount=" . $amount);
    exit();
}

$merchant_data = 'order_id=' . $order_id . '&';
$merchant_data .= 'merchant_id=4447589&';
$merchant_data .= 'amount=' . $amount . '&';
$merchant_data .= 'currency=INR&';
$merchant_data .= 'redirect_url=https://hprc.in/payment/photoContestResponseHandler.php&';
$merchant_data .= 'cancel_url=https://hprc.in/payment/photoContestResponseHandler.php&';
$merchant_data .= 'language=EN&';
$merchant_data .= 'billing_name=' . $name . '&';
$merchant_data .= 'billing_tel=' . $mobile . '&';
$merchant_data .= 'billing_email=' . $email . '&';

$working_key = hprc_secret('CCAVENUE_WORKING_KEY');
$access_code = hprc_secret('CCAVENUE_ACCESS_CODE');
$encrypted_data = encrypt($merchant_data, $working_key);
?>
<html>
<head><title>CCAvenue Payment</title></head>
<body>
<center>
<form method="post" name="redirect" action="https://secure.ccavenue.com/transaction/transaction.do?command=initiateTransaction">
<input type=hidden name=encRequest value="<?php echo $encrypted_data; ?>">
<input type=hidden name=access_code value="<?php echo htmlspecialchars($access_code, ENT_QUOTES); ?>">
</form>
</center>
<script language='javascript'>document.redirect.submit();</script>
</body>
</html>
