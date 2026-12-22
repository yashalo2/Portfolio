<?php
session_start();
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/Headers.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$db = new Database();
$conn = $db->getConnection();
if (!$conn) {
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed']);
    exit;
}

$title = trim((string) ($_POST['title'] ?? ''));
$tech = (int) ($_POST['tech'] ?? 0);
$summery = trim((string) ($_POST['summery'] ?? ''));
$numberOfTags = (int) ($_POST['numberOfTags'] ?? 0);
$postProject = strtolower(trim((string) ($_POST['postProject'] ?? 'yes')));
$post = ($postProject === 'no') ? 0 : 1;

if ($title === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Title is required']);
    exit;
}

$imagePath = '';
if (!empty($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
    $targetDir = __DIR__ . '/images/';
    if (!is_dir($targetDir) && !mkdir($targetDir, 0755, true)) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create images directory']);
        exit;
    }

    $allowedExt = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
    $allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    $ext = strtolower(pathinfo((string) $_FILES['image']['name'], PATHINFO_EXTENSION));

    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    $mime = $finfo ? finfo_file($finfo, $_FILES['image']['tmp_name']) : '';
    if ($finfo) {
        finfo_close($finfo);
    }

    if (!in_array($ext, $allowedExt, true) || !in_array($mime, $allowedMimes, true)) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid image type']);
        exit;
    }

    $fileName = bin2hex(random_bytes(8)) . '_' . time() . '.' . $ext;
    $fullPath = $targetDir . $fileName;

    if (!move_uploaded_file($_FILES['image']['tmp_name'], $fullPath)) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to save uploaded image']);
        exit;
    }

    // Store relative path for web/API responses
    $imagePath = 'images/' . $fileName;
}

$conn->begin_transaction();

try {
    $stmt = $conn->prepare(
        'INSERT INTO project (title, techId, summery, metrics, post) VALUES (?, ?, ?, ?, ?)'
    );
    if (!$stmt) {
        throw new RuntimeException('Prepare failed: ' . $conn->error);
    }

    $stmt->bind_param('sissi', $title, $tech, $summery, $imagePath, $post);
    if (!$stmt->execute()) {
        throw new RuntimeException('Insert project failed: ' . $stmt->error);
    }

    $projectId = (int) $conn->insert_id;
    $stmt->close();

    if ($numberOfTags > 0) {
        $tagStmt = $conn->prepare('INSERT INTO tags (tag, projectId) VALUES (?, ?)');
        if (!$tagStmt) {
            throw new RuntimeException('Prepare tags failed: ' . $conn->error);
        }

        for ($i = 1; $i <= $numberOfTags; $i++) {
            $tagName = trim((string) ($_POST['tag' . $i] ?? ''));
            if ($tagName === '') {
                continue;
            }
            $tagStmt->bind_param('si', $tagName, $projectId);
            if (!$tagStmt->execute()) {
                throw new RuntimeException('Insert tag failed: ' . $tagStmt->error);
            }
        }
        $tagStmt->close();
    }

    $conn->commit();

    echo json_encode([
        'stored' => 'project posted successfully',
    ]);
} catch (Throwable $e) {
    $conn->rollback();
    http_response_code(500);
    echo json_encode([
        'error' => 'Failed to post project',
        'detail' => $e->getMessage(),
    ]);
}