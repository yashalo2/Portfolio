<?php
include 'config.php';
require_once './Headers.php';
    $db = new Database();
    $conn = $db->getConnection();
    if ($_SERVER['REQUEST_METHOD'] == 'POST') {
        $Name = $_POST['Name'];
        $Email = $_POST['Email'];
        $Role = $_POST['Role'];
        $Bio = $_POST['Bio'];
        $stmt =$conn->prepare("UPDATE Proffile SET Fname=?, Prole=?, Info=?, Email=? WHERE id=1");
        $stmt->bind_param("ssss", $Name, $Role, $Bio, $Email);
        if($stmt->execute()){
            echo json_encode(['success' => 'User Logged In']);
        } else {
            echo json_encode(['error' => 'Error: ' . $stmt->error]);

        }

        
    }

