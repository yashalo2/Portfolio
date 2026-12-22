<?php
include 'config.php';
require_once './Headers.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

if (!isset($_GET['id']) || !filter_var($_GET['id'], FILTER_VALIDATE_INT) || (int) $_GET['id'] <= 0) {
    http_response_code(400);
    echo json_encode(['error' => 'Valid numeric id is required']);
    exit;
}

$id = (int) $_GET['id'];

$db = new Database();
$conn = $db->getConnection();
if (!$conn) {
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed']);
    exit;
}

$sql = "SELECT
            p.id,
            p.title,
            p.summery,
            ta.techName,
            ta.icon,
            ta.catagory,
            t.tag,
            p.metrics
        FROM project p
        JOIN techStack ta ON p.techId = ta.id
        LEFT JOIN tags t ON p.id = t.projectId
        WHERE p.id = ?";

$stmt = $conn->prepare($sql);
if (!$stmt) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to prepare query', 'detail' => $conn->error]);
    exit;
}

$stmt->bind_param('i', $id);
if (!$stmt->execute()) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to execute query', 'detail' => $stmt->error]);
    $stmt->close();
    exit;
}

$result = $stmt->get_result();
$data = [];

if ($result) {
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
}

$stmt->close();
echo json_encode($data);