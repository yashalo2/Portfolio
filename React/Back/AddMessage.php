<?php
include 'config.php';
require_once './Headers.php';
    $db = new Database();
    $conn = $db->getConnection();
    if ($_SERVER['REQUEST_METHOD'] == 'POST') {
        $name = $_POST['name'];
        $email = $_POST['email'];
        $detail = $_POST['detail'];
        $stmt =$conn->prepare("INSERT INTO message (Fname, email, detail) VALUES (?, ?, ?)");
        $stmt->bind_param("sss", $name, $email, $detail);
        if($stmt->execute()){
            echo json_encode(['success' => 'Message submitted successfully']);
        } else {
            echo json_encode(['error' => 'Error: ' . $stmt->error]);

        }

        
    }

