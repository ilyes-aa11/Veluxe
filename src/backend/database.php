<?php

$host = "localhost";
$db = "veluxdb";
$user = "root";
$pass = "ilyesgamer";

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT); // enables throwing exceptions for execute_query function

$conn = new mysqli($host,$user,$pass,$db);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>