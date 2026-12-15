<?php
// Registry of HPRC photography contests. Server-side source of truth for fee,
// deadlines and the open flags; mirrored (display only) in
// src/content/photo-contest.ts. Keep `fee` and the flags in sync there.
//
// Shared helpers for the photoContest*.php handlers, the upload endpoint and the
// admin API also live here.

function photo_contests() {
    return [
        'polo-photo-2026-12' => [
            'name'              => 'HPRC Amateur Polo Photography Contest 2026',
            'dates'             => '17th to 20th December 2026',
            'fee'               => 1000,
            'registrationOpen'  => true,
            // Registration closes at the end of this day (IST).
            'registrationClose' => '2026-12-16 23:59:59',
            // Photo uploads accepted until the end of this day (IST).
            'submissionClose'   => '2026-12-30 23:59:59',
            'maxPhotos'         => 10,
            'pagePath'          => '/events/polo-photography-contest-dec-26',
            // Google Apps Script /exec URL for the contest sheet. Empty = no sync.
            'webhookUrl'        => 'https://script.google.com/macros/s/AKfycbzqKnOh_PAv6NuHjKhRz4AD7M6q6lhAOFiT3j9hIumy1dJGttYgatRXgrI0P6VBMMjT/exec',
            'contactName'       => 'Affan Intekhab',
            'contactPhone'      => '+91 81420 65655',
        ],
    ];
}

function photo_contest($slug) {
    $all = photo_contests();
    return isset($all[$slug]) ? $all[$slug] : null;
}

function photo_contest_now_ist() {
    return new DateTime('now', new DateTimeZone('Asia/Kolkata'));
}

function photo_contest_before($deadline) {
    return photo_contest_now_ist() <= new DateTime($deadline, new DateTimeZone('Asia/Kolkata'));
}

function photo_contest_registration_open($cfg) {
    return !empty($cfg['registrationOpen']) && photo_contest_before($cfg['registrationClose']);
}

// Public entry number, e.g. "PC-0007".
function photo_contest_entry_no($id) {
    return 'PC-' . str_pad((string)(int)$id, 4, '0', STR_PAD_LEFT);
}

// "PC-0007", "pc7", "7" -> 7; anything else -> 0.
function photo_contest_parse_entry_no($s) {
    if (preg_match('/^\s*(?:pc)?[\s-]*0*(\d{1,7})\s*$/i', (string)$s, $m)) {
        return (int)$m[1];
    }
    return 0;
}

function photo_contest_is_paid($status) {
    return $status === 'Success' || $status === 'Successful';
}

function photo_contest_digits($s) {
    return preg_replace('/\D/', '', (string)$s);
}

// Push one confirmed entry to the contest's Google Sheet (no-op without a URL).
function photo_contest_push_sheet($cfg, $row) {
    if (empty($cfg['webhookUrl'])) {
        return;
    }
    $data = [
        'entryNo'      => photo_contest_entry_no($row['id']),
        'name'         => $row['name'],
        'age'          => $row['age'],
        'mobile'       => $row['mobile'],
        'email'        => $row['email'],
        'city'         => $row['city'],
        'occupation'   => $row['occupation'],
        'camera'       => $row['camera'],
        'creditName'   => $row['creditName'],
        'member'       => $row['isMember'] ? 'Yes' : 'No',
        'membershipNo' => $row['membershipNo'],
        'instagram'    => $row['instagram'],
        'guardian'     => $row['guardian'],
        'days'         => $row['days'],
        'payMethod'    => $row['payMethod'] === 'reception' ? 'Reception' : 'Online',
        'amount'       => $row['amount'],
        'tracking_id'  => $row['tracking_id'],
        'edition'      => $cfg['name'],
    ];
    $ch = curl_init($cfg['webhookUrl']);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
    curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type:application/json']);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
    curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 3);
    curl_setopt($ch, CURLOPT_TIMEOUT, 8);
    curl_setopt($ch, CURLOPT_NOSIGNAL, 1);
    $res = curl_exec($ch);
    if ($res === false) {
        error_log('PHOTO_CONTEST: sheet webhook failed: ' . curl_error($ch));
    }
    curl_close($ch);
}

// Fujifilm is the contest's official sponsor: add its logo to every contest email.
function photo_contest_with_sponsor($html) {
    $block = "<div style='padding: 20px; text-align: center; border-top: 1px solid #eee;'>"
        . "<p style='margin: 0 0 10px; font-size: 11px; color: #888; text-transform: uppercase; letter-spacing: 0.15em;'>Official sponsor</p>"
        . "<img src='https://hprc.in/events/photo-contest-2026/fujifilm.png' alt='Fujifilm' width='200' style='width: 200px; max-width: 60%; height: auto;'>"
        . "</div>";
    $at = strrpos($html, "<div style='background-color: #f9f9f9");
    if ($at === false) {
        $at = strrpos($html, '</div>');
    }
    return $at === false ? $html . $block : substr($html, 0, $at) . $block . substr($html, $at);
}

// Confirmation email + admin notification for a paid entry.
function photo_contest_send_confirmation($cfg, $row) {
    $entryNo = photo_contest_entry_no($row['id']);
    if (!empty($row['email'])) {
        $details = ['events' => "Entry number: $entryNo. Collect your pass at the HPRC reception. "
            . "Upload up to {$cfg['maxPhotos']} photographs at https://hprc.in{$cfg['pagePath']}/submit by 30 December. "
            . "Shooting sessions: morning 6-9 am, evening 5-7 pm, and the arena polo matches 17-20 December (Final on Sunday 20th). "
            . "At the arena, use the two FUJIFILM Corners. No flash or drones. "
            . "Full details: https://hprc.in{$cfg['pagePath']}#when-and-where"];
        $html = get_success_email_body($row['name'], $entryNo, $row['amount'], $row['tracking_id'] ?: 'Reception', $details, $cfg['name'], $cfg['dates']);
        // The shared template is worded for online event entries; adjust it for the contest.
        $html = str_replace('Selected Events:', 'Your entry', $html);
        if ($row['payMethod'] === 'reception') {
            $html = str_replace('Your payment was successful and your entry has been secured.',
                'Your entry fee has been received at the club reception and your entry is confirmed.', $html);
        }
        $html = preg_replace('~(?<![\'"=])(https://hprc\.in/[^\s<\'"]*[^\s<\'".,])~', "<a href='$1' style='color: #b19355;'>$1</a>", $html);
        send_hprc_email($row['email'], $row['name'], "Entry Confirmed ($entryNo) - " . $cfg['name'], photo_contest_with_sponsor($html));
    }
    $rows = [
        'Entry no' => $entryNo, 'Name' => $row['name'], 'Age' => $row['age'], 'Mobile' => $row['mobile'],
        'Email' => $row['email'], 'City' => $row['city'], 'Credit name' => $row['creditName'],
        'Member' => $row['isMember'] ? ('Yes ' . $row['membershipNo']) : 'No', 'Days' => $row['days'],
        'Paid via' => $row['payMethod'] === 'reception' ? 'Reception' : 'Online', 'Amount' => 'Rs ' . $row['amount'],
    ];
    $html = '<h3>Photography contest entry confirmed: ' . htmlspecialchars($entryNo) . "</h3><table cellpadding='6'>";
    foreach ($rows as $k => $v) {
        $html .= '<tr><td>' . htmlspecialchars($k) . '</td><td>' . htmlspecialchars((string)$v) . '</td></tr>';
    }
    $html .= '</table>';
    send_admin_notification("PHOTO CONTEST: {$row['name']} ($entryNo)", $html);
}
