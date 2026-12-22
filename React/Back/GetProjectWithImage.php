<?php
include 'config.php';
require_once './Headers.php';
    $db = new Database();
    $conn = $db->getConnection();
    if ($_SERVER['REQUEST_METHOD'] == 'GET') {
        $stmt =$conn->prepare("SELECT 
                                        p.id,
                                        p.title,
                                        p.summery,
                                        t.techName,
                                        p.metrics,
                                        p.image
                                        from project p 
                                        join techStack t on p.techId=t.id");
        $stmt->execute();
        $result = $stmt->get_result();
        $data = [];

    if ($result && $result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            $data[] = $row;
        }
    }

    echo json_encode($data);

        
    }

