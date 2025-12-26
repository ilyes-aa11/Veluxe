<?php
header('Content-Type: text/html');
$method = $_SERVER['REQUEST_METHOD'];

if($method != 'GET') {
    http_response_code(405);
    echo 'Only GET method allowed';
    exit;
}

$config = require(__DIR__ . '/config.php');
$url = $config['HOST_DOMAIN'];
session_start();

$_SESSION = array();

session_destroy();
header("Location: http://$url/frontend/html/admin_login.html",true,302);