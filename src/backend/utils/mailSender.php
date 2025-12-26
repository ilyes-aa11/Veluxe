<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$config = require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/../../vendor/autoload.php';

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
            you can reside in the room until the due date: {$request['end_date']} 
            Best regards";
            $subject = "Room Booking Request";
            break;
        case 'conference':
            $body = "Dear $lastName, Your booking request for a conference room at: {$request['preferred_date']}
            has been accepted\n
            Best regards";
            $subject = "Conference Room Booking Request";
            break;
        case 'dining':
            $body = "Dear $lastName, Your booking request for a dining table has been accepted
            please come forward at the date: {$request['preferred_date']} to claim your table\n
            Best regards";
            $subject = "Dining Table Booking Request";
            break;
        case 'spa':
            $body = "Dear $lastName, Your booking request for the spa access has been accepted
            you have full access to our spa and swimming pool services during the whole day of
            the date: {$request['preferred_date']}\n
            Best regards";
            $subject = "Spa Access Booking Request";
            break;
        case 'gym':
            $body = "Dear $lastName, Your booking request for the gym access has been accepted
            you have full access to our gym during the period from: {$request['start_date']}
            to: {$request['end_date']}\n
            Best regards";
            $subject = "Gym Access Booking Request";
            break;
        case 'tourism':
            $body = "Dear $lastName, Your booking request for the city tour has been accepted
            please come forward at: {$request['preferred_date']} to meet your guide
            through the city\n
            Best regards";
            $subject = "City Tour Booking Request";
            break;
        case 'transport':
            $body = "Dear $lastName, Your booking request for the transport car of type
            {$request['car_type']} has been accepted
            please come forward to the reception at: {$request['preferred_date']}
            to meet your chauffeur\n
            Best regards";
            $subject = "Transport Car Booking Request";
            break;        
    }

    sendMail($email,$subject,$body);
}