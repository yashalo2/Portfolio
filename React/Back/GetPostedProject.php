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
                                        ta.techName,
                                        ta.icon,
                                        ta.catagory,
                                        t.tag,
                                        p.metrics
                                        from project p 
                                        join techStack ta on p.techId=ta.id
                                        left join tags t on p.id=t.projectId
                                        where p.post = 1");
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

