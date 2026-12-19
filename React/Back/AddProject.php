<?php
session_start();
include 'config.php';

require_once './Headers.php';

// if (!isset($_SESSION['id'])) {
//     echo json_encode(['notLogged' => 'User not logged in']);
//     exit;
// }

$db = new Database();
$conn = $db->getConnection();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $title= $_POST['title'];
    $tech = $_POST['tech'];
    $summery = $_POST['summery'];
    $image = $_FILES['image'];
    
    
        $imagePath = "";
        if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
            $targetDir = "images/";
            $originalName = basename($_FILES["image"]["name"]);
            $extension = pathinfo($originalName, PATHINFO_EXTENSION);
            $newFileName = uniqid() . "_" . time() . "." . $extension;
            $targetFilePath = $targetDir . $newFileName;
            if (move_uploaded_file($_FILES["image"]["tmp_name"], $targetFilePath)) {
                $imagePath = $targetFilePath;
            }
        }

        $store = $conn->prepare('INSERT INTO project (
        title,
        techId,
        summery,
        metrics
    ) VALUES (?, ?, ?, ?)');

        $store->bind_param('siss', $title, $tech, $summery, $imagePath);

        if ($store->execute()) {
            echo json_encode(['stored' => 'project posted successfully']);
        } else {
            echo json_encode(['error' => 'Failed to post project']);
        }
        $store->close();
    } else {
        echo json_encode(['Exist' => 'Method not allowed']);
    }

