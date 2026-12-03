<?php
// GET ?contest=<slug> -> text/csv of every entry for the contest.

require_once __DIR__ . '/_auth.php';
require_once __DIR__ . '/../../dbconnect.php';
require_once __DIR__ . '/../../photo_contest.php';

require_admin_token();

$slug = isset($_GET['contest']) ? $_GET['contest'] : '';
if (!photo_contest($slug)) {
    http_response_code(400);
    exit('Unknown contest');
}

$stmt = $conn->prepare("SELECT e.*, (SELECT COUNT(*) FROM photo_contest_photos p WHERE p.entry_id = e.id) AS photoCount
    FROM photo_contest_entries e WHERE e.contest = ? ORDER BY e.id");
$stmt->bind_param('s', $slug);
$stmt->execute();
$result = $stmt->get_result();

header('Content-Type: text/csv; charset=utf-8');
header('Content-Disposition: attachment; filename="' . $slug . '_entries_' . date('Ymd_His') . '.csv"');
header('Cache-Control: no-store');

$out = fopen('php://output', 'w');
fputcsv($out, ['Entry no', 'Name', 'Age', 'Mobile', 'Email', 'City', 'Occupation', 'Camera', 'Credit name',
    'Member', 'Membership no', 'Instagram', 'Parent/guardian', 'Days', 'Pay method', 'Amount', 'Status',
    'Tracking ID', 'Payment mode', 'Trans date', 'Photos', 'Created at']);
while ($row = $result->fetch_assoc()) {
    fputcsv($out, [photo_contest_entry_no($row['id']), $row['name'], $row['age'], $row['mobile'], $row['email'],
        $row['city'], $row['occupation'], $row['camera'], $row['creditName'], $row['isMember'] ? 'Yes' : 'No',
        $row['membershipNo'], $row['instagram'], $row['guardian'], $row['days'], $row['payMethod'], $row['amount'],
        $row['order_status'], $row['tracking_id'], $row['payment_mode'], $row['trans_date'], $row['photoCount'],
        $row['created_at']]);
}
fclose($out);
exit;
