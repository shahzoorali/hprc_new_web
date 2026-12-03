<?php
// HPRC photography contest: photo submission API (JSON).
//
// POST action=list    entryNo, mobile          -> { entryNo, name, max, photos: [{id, name, size}] }
// POST action=upload  entryNo, mobile, photo   -> same as list, after saving one file
// POST action=delete  entryNo, mobile, photoId -> same as list
//
// The entrant proves ownership with their entry number + registered mobile.
// Only paid entries may upload, up to `maxPhotos`, until `submissionClose`.
// One file per request keeps each request under the server's body-size limit.

require("dbconnect.php");
require_once("photo_contest.php");

$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
if (in_array($origin, ['https://hprc.in', 'https://www.hprc.in', 'http://localhost:3000'], true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
}
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('Access-Control-Allow-Methods: POST');
    exit;
}
header('Content-Type: application/json');
header('Cache-Control: no-store');

const PC_MAX_BYTES = 25 * 1024 * 1024;

function pc_fail($code, $msg) {
    http_response_code($code);
    echo json_encode(['error' => $msg]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') pc_fail(405, 'POST only.');

// An oversize body empties $_POST entirely; say so instead of "entry not found".
if (empty($_POST) && isset($_SERVER['CONTENT_LENGTH']) && (int)$_SERVER['CONTENT_LENGTH'] > 0) {
    pc_fail(413, 'That file is too large to upload. Files must be under 25 MB.');
}

$id = photo_contest_parse_entry_no(isset($_POST['entryNo']) ? $_POST['entryNo'] : '');
$mobile = photo_contest_digits(isset($_POST['mobile']) ? $_POST['mobile'] : '');
if ($id <= 0 || strlen($mobile) < 10) pc_fail(400, 'Enter your entry number and registered mobile number.');

$stmt = $conn->prepare("SELECT * FROM photo_contest_entries WHERE id = ? LIMIT 1");
$stmt->bind_param('i', $id);
$stmt->execute();
$entry = $stmt->get_result()->fetch_assoc();

// Compare the last 10 digits so "+91 98..." and "98..." both match.
if (!$entry || substr(photo_contest_digits($entry['mobile']), -10) !== substr($mobile, -10)) {
    pc_fail(404, 'No entry matches that entry number and mobile number.');
}
$cfg = photo_contest($entry['contest']);
if (!$cfg) pc_fail(404, 'Unknown contest.');
if (!photo_contest_is_paid($entry['order_status'])) {
    pc_fail(403, 'Your entry is not confirmed yet. Please complete the entry fee payment first.');
}

function pc_list($conn, $entry, $cfg) {
    $stmt = $conn->prepare("SELECT id, originalName, sizeBytes FROM photo_contest_photos WHERE entry_id = ? ORDER BY id");
    $stmt->bind_param('i', $entry['id']);
    $stmt->execute();
    $r = $stmt->get_result();
    $photos = [];
    while ($row = $r->fetch_assoc()) {
        $photos[] = ['id' => (int)$row['id'], 'name' => $row['originalName'], 'size' => (int)$row['sizeBytes']];
    }
    return [
        'entryNo' => photo_contest_entry_no($entry['id']),
        'name' => $entry['name'],
        'max' => (int)$cfg['maxPhotos'],
        'open' => photo_contest_before($cfg['submissionClose']),
        'photos' => $photos,
    ];
}

$action = isset($_POST['action']) ? $_POST['action'] : 'list';
$open = photo_contest_before($cfg['submissionClose']);

if ($action === 'upload') {
    if (!$open) pc_fail(403, 'Submissions have closed.');
    $current = pc_list($conn, $entry, $cfg);
    if (count($current['photos']) >= $cfg['maxPhotos']) pc_fail(409, "You have already submitted {$cfg['maxPhotos']} photographs.");

    if (!isset($_FILES['photo']) || $_FILES['photo']['error'] !== UPLOAD_ERR_OK) {
        $err = isset($_FILES['photo']) ? $_FILES['photo']['error'] : -1;
        if ($err === UPLOAD_ERR_INI_SIZE || $err === UPLOAD_ERR_FORM_SIZE) pc_fail(413, 'That file is too large. Files must be under 25 MB.');
        pc_fail(400, 'The upload did not arrive. Please try again.');
    }
    $file = $_FILES['photo'];
    if ($file['size'] > PC_MAX_BYTES) pc_fail(413, 'That file is too large. Files must be under 25 MB.');

    $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    $mime = mime_content_type($file['tmp_name']);
    $allowed = ['jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png',
                'heic' => 'image/heic', 'heif' => 'image/heif', 'tif' => 'image/tiff', 'tiff' => 'image/tiff'];
    if (!isset($allowed[$ext]) || strpos((string)$mime, 'image/') !== 0) {
        pc_fail(415, 'Please upload JPG, PNG, HEIC or TIFF photographs.');
    }

    $dir = __DIR__ . '/uploads/photo_contest/photos/';
    if (!is_dir($dir) && !mkdir($dir, 0755, true)) pc_fail(500, 'Server storage error. Please contact HPRC.');
    $fileName = photo_contest_entry_no($entry['id']) . '_' . bin2hex(random_bytes(6)) . '.' . $ext;
    if (!move_uploaded_file($file['tmp_name'], $dir . $fileName)) pc_fail(500, 'Could not save the file. Please try again.');

    $orig = mb_substr(basename($file['name']), 0, 255);
    $path = 'uploads/photo_contest/photos/' . $fileName;
    $size = (int)$file['size'];
    $stmt = $conn->prepare("INSERT INTO photo_contest_photos (entry_id, filePath, originalName, sizeBytes) VALUES (?,?,?,?)");
    $stmt->bind_param('issi', $entry['id'], $path, $orig, $size);
    $stmt->execute();
} elseif ($action === 'delete') {
    if (!$open) pc_fail(403, 'Submissions have closed.');
    $pid = isset($_POST['photoId']) ? (int)$_POST['photoId'] : 0;
    $stmt = $conn->prepare("SELECT filePath FROM photo_contest_photos WHERE id = ? AND entry_id = ?");
    $stmt->bind_param('ii', $pid, $entry['id']);
    $stmt->execute();
    $row = $stmt->get_result()->fetch_assoc();
    if ($row) {
        @unlink(__DIR__ . '/' . $row['filePath']);
        $stmt = $conn->prepare("DELETE FROM photo_contest_photos WHERE id = ?");
        $stmt->bind_param('i', $pid);
        $stmt->execute();
    }
}

echo json_encode(pc_list($conn, $entry, $cfg));
