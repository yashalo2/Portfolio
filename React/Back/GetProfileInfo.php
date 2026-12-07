<?php
include 'config.php';
require_once './Headers.php';
    $db = new Database();
    $conn = $db->getConnection();
    if ($_SERVER['REQUEST_METHOD'] == 'GET') {
        $stmt = $conn->prepare("SELECT * FROM Proffile where id = 1");
        $stmt->execute();
        $result = $stmt->get_result();
        if ($result->num_rows > 0) {
            $row = $result->fetch_assoc();
            echo json_encode($row);
        } else {
            echo json_encode(['error' => 'No profile information found']);
        }
    }else{
        echo json_encode(['error' => 'Invalid request method']);
    }

