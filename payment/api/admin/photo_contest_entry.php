<?php
// GET  ?id=                     -> one entry with every column + its photos
// POST id=<id>&action=mark_paid -> record a reception payment, then email the
//                                  confirmation and push the row to the sheet.

require_once __DIR__ . '/_auth.php';
require_once __DIR__ . '/../../dbconnect.php';
require_once __DIR__ . '/../../photo_contest.php';

require_admin_token();
admin_json_headers();

$id = isset($_REQUEST['id']) ? (int)$_REQUEST['id'] : 0;

function pc_load($conn, $id) {
    $stmt = $conn->prepare("SELECT * FROM photo_contest_entries WHERE id = ? LIMIT 1");
    $stmt->bind_param('i', $id);
    $stmt->execute();
    return $stmt->get_result()->fetch_assoc();
}

$row = $id > 0 ? pc_load($conn, $id) : null;
if (!$row) {
    http_response_code(404);
    echo json_encode(['error' => 'Not found']);
    exit;
}
$cfg = photo_contest($row['contest']);

if ($_SERVER['REQUEST_METHOD'] === 'POST' && (isset($_POST['action']) ? $_POST['action'] : '') === 'mark_paid') {
    if (!photo_contest_is_paid($row['order_status'])) {
        $now = photo_contest_now_ist()->format('d/m/Y H:i:s');
        $ref = isset($_POST['reference']) ? mb_substr(trim($_POST['reference']), 0, 128) : '';
        $stmt = $conn->prepare("UPDATE photo_contest_entries SET order_status='Success', payment_mode='Reception',
            status_message='Paid at HPRC reception', trans_date=?, bank_ref_no=?, amount=? WHERE id=?");
        $amount = (string)(int)$cfg['fee'];
        $stmt->bind_param('sssi', $now, $ref, $amount, $id);
        $stmt->execute();
        $row = pc_load($conn, $id);
        if ($cfg) {
            require_once __DIR__ . '/../../mailer.php';
            require_once __DIR__ . '/../../email_templates.php';
            photo_contest_send_confirmation($cfg, $row);
            photo_contest_push_sheet($cfg, $row);
        }
    }
}

$stmt = $conn->prepare("SELECT id, filePath, originalName, sizeBytes, created_at FROM photo_contest_photos WHERE entry_id = ? ORDER BY id");
$stmt->bind_param('i', $id);
$stmt->execute();
$r = $stmt->get_result();
$photos = [];
while ($p = $r->fetch_assoc()) {
    $photos[] = ['id' => (int)$p['id'], 'filePath' => $p['filePath'], 'name' => $p['originalName'],
                 'size' => (int)$p['sizeBytes'], 'created_at' => $p['created_at']];
}

$row['id'] = (int)$row['id'];
$row['entryNo'] = photo_contest_entry_no($row['id']);
$row['isMember'] = (bool)$row['isMember'];
$row['isPaid'] = photo_contest_is_paid($row['order_status']);
$row['contestName'] = $cfg ? $cfg['name'] : $row['contest'];
$row['photos'] = $photos;

echo json_encode($row);
