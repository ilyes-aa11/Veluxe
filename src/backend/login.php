<?php
header('Content-Type: text/html; charset=UTF-8');

$method = $_SERVER['REQUEST_METHOD'];

if($method != "POST") {
    http_response_code(405);
    echo 'Only POST method allowed!';
}

else {
    $config = require(__DIR__ . '/config.php');
    $username = $config['GMAIL_USERNAME'];
    $password = $config['ADMIN_PASSWORD'];
    $url = $config['HOST_DOMAIN'];
    if(isset($_POST['email'],$_POST['password']) && $_POST['email'] === $username && $_POST['password'] === $password) {
        session_start();
        $_SESSION['ADMIN_AUTH'] = true;
        
        header("Location: http://$url/frontend/html/adminDashboard.html",true,302);
    }
    else {
        http_response_code(401);
        echo 'wrong email or password';
    }
}