<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require '../vendor/autoload.php';
$config = require './config.php';

$mailer = new PHPMailer(true);
$mailer->isSMTP();
$mailer->Host       = 'smtp.gmail.com';
$mailer->SMTPAuth   = true;
$mailer->Username   = $config['GMAIL_USERNAME'];
$mailer->Password   = $config['GMAIL_APP_PASSWORD'];
$mailer->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
$mailer->Port       = 587;
$mailer->CharSet    = 'UTF-8';

function sendMail(string $to,string $subject,string $mainBody,?string $altBody = null) {
    try {
        global $mailer;
        global $config;

        $mailer->clearAddresses();
        $mailer->clearAttachments();

        $mailer->setFrom($config['GMAIL_USERNAME'],'Veluxe Hotel');
        $mailer->addAddress($to);
        $mailer->isHTML(true);
        $mailer->Subject = $subject;
        $mailer->Body = $mainBody;
        if($altBody != null) {
            $mailer->AltBody = $altBody;
        }
        $mailer->send();
        return true;
    }
    catch(Exception $e) {
        error_log('Mailer Error: ' . $mailer->ErrorInfo);
        return false;
    }
}

function notifyCustomer(mysqli $conn,$request,$category) {
    $reqID = $request['req_id'];
    $sql = "SELECT first_name,last_name,email FROM customers WHERE cus_id = ?";
    $res = $conn->execute_query($sql,[$request['cus_id']]);
    $row = $res->fetch_assoc();
    $lastName = $row['last_name'];
    $email = $row['email'];

    switch($category) {
        case 'room':
            $body = "Dear $lastName, Your booking request for a {$request['room_type']} has been accepted
            please come forward at the date: {$request['start_date']} to claim your room\n
            Best regards";

            sendMail($email,"Room Booking Request",$body);
            break;
    }
}