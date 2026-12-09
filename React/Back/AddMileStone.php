<?php
include 'config.php';
require_once './Headers.php';
    $db = new Database();
    $conn = $db->getConnection();
    if ($_SERVER['REQUEST_METHOD'] == 'POST') {
        $title = $_POST['title'];
        $period = $_POST['period'];
        $summary = $_POST['summary'];
        $stmt =$conn->prepare("INSERT INTO mileStone (title, period, summery) VALUES (?, ?, ?)");
        $stmt->bind_param("sss", $title, $period, $summary);
        if($stmt->execute()){
            echo json_encode(['success' => 'User Logged In']);
        } else {
            echo json_encode(['error' => 'Error: ' . $stmt->error]);

        }

        
    }

