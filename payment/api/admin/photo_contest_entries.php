<?php
// GET ?contest=<slug>&status=paid|reception|unpaid&q=
//   -> { contest: {...}, stats: {...}, entries: [...] } for the admin list.

require_once __DIR__ . '/_auth.php';
require_once __DIR__ . '/../../dbconnect.php';
require_once __DIR__ . '/../../photo_contest.php';

require_admin_token();
admin_json_headers();

$slug = isset($_GET['contest']) ? $_GET['contest'] : '';
$cfg = photo_contest($slug);
if (!$cfg) {
    http_response_code(400);
    echo json_encode(['error' => 'Unknown contest']);
    exit;
}

$stmt = $conn->prepare("SELECT e.*, (SELECT COUNT(*) FROM photo_contest_photos p WHERE p.entry_id = e.id) AS photoCount
    FROM photo_contest_entries e WHERE e.contest = ? ORDER BY e.id DESC");
$stmt->bind_param('s', $slug);
$stmt->execute();
$result = $stmt->get_result();

$status = isset($_GET['status']) ? $_GET['status'] : '';
$q = isset($_GET['q']) ? mb_strtolower(trim($_GET['q'])) : '';

$stats = ['total' => 0, 'paid' => 0, 'reception' => 0, 'unpaid' => 0, 'revenue' => 0.0, 'photos' => 0];
$entries = [];
while ($row = $result->fetch_assoc()) {
    $paid = photo_contest_is_paid($row['order_status']);
    $kind = $paid ? 'paid' : ($row['order_status'] === 'Awaiting reception payment' ? 'reception' : 'unpaid');
    $stats['total']++;
    $stats[$kind]++;
    if ($paid) $stats['revenue'] += (float)$row['amount'];
    $stats['photos'] += (int)$row['photoCount'];

    if ($status !== '' && $status !== $kind) continue;
    $entryNo = photo_contest_entry_no($row['id']);
    if ($q !== '' && strpos(mb_strtolower($entryNo . ' ' . $row['name'] . ' ' . $row['mobile'] . ' ' . $row['email'] . ' ' . $row['city']), $q) === false) continue;

    $entries[] = [
        'id' => (int)$row['id'],
        'entryNo' => $entryNo,
        'name' => $row['name'],
        'age' => (int)$row['age'],
        'mobile' => $row['mobile'],
        'email' => $row['email'],
        'city' => $row['city'],
        'isMember' => (bool)$row['isMember'],
        'payMethod' => $row['payMethod'],
        'amount' => $row['amount'],
        'order_status' => $row['order_status'],
        'paymentState' => $kind,
        'photoCount' => (int)$row['photoCount'],
        'created_at' => $row['created_at'],
    ];
}

echo json_encode([
    'contest' => ['slug' => $slug, 'name' => $cfg['name'], 'dates' => $cfg['dates'], 'fee' => $cfg['fee'], 'maxPhotos' => $cfg['maxPhotos']],
    'stats' => $stats,
    'entries' => $entries,
]);
