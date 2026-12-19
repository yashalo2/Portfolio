<?php
include 'config.php';
require_once './Headers.php';
    $db = new Database();
    $conn = $db->getConnection();
    if ($_SERVER['REQUEST_METHOD'] == 'POST') {
        $Name = $_POST['techName'];
        $icon = $_FILES['icon'];
        $catagory = $_POST['category'];
        $techLevel = $_POST['techLevel'];
        $descriptions = $_POST['descriptions'];
         $imagePath = "";
        if (isset($_FILES['icon']) && $_FILES['icon']['error'] === UPLOAD_ERR_OK) {
            $targetDir = "icons/";
            $originalName = basename($_FILES["icon"]["name"]);
            $extension = pathinfo($originalName, PATHINFO_EXTENSION);
            $newFileName = uniqid() . "_" . time() . "." . $extension;
            $targetFilePath = $targetDir . $newFileName;
            if (move_uploaded_file($_FILES["icon"]["tmp_name"], $targetFilePath)) {
                $imagePath = $targetFilePath;
            }
        }

        $stmt =$conn->prepare("INSERT INTO techStack (techName,icon,catagory,techLevel,descriptions) VALUES (?, ?, ?, ?, ?)");
        $stmt->bind_param("sssss", $Name, $imagePath, $catagory, $techLevel, $descriptions);
        if($stmt->execute()){
            echo json_encode(['success' => 'User Logged In']);
        } else {
            echo json_encode(['error' => 'Error: ' . $stmt->error]);

        }

        
    }

