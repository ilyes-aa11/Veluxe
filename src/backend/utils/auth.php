<?php 
function authenticateAdmin() {
    session_start();
    if(!isset($_SESSION['ADMIN_AUTH']) || $_SESSION['ADMIN_AUTH'] != true) {
        http_response_code(401);
        echo json_encode(['message' => 'Only users with admin priviliges has access to this resource']);
        exit;
    }
}