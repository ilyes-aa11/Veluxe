<?php

include "database.php";
include "customersUtils.php";
include "PostRequestHandler.php";
include "GetRequestHandler.php";
include "DELETE-request.php";

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'POST':
        header('Content-Type: application/json');
        $rawBody = file_get_contents("php://input");
        $body = json_decode($rawBody,true);

        $customerID = getCustomerID($conn,$body["ssn"]);
        if($customerID === null) {
            $customerID = createCustomer($conn,$body["ssn"],$body["firstName"],$body["lastName"],$body["email"],$body["phone"]);
        }
        
        switch ($body["reqCategory"]) {
            case 'room':
                handleRoomPOST($conn,$body,$customerID);
                break;
            case 'dining':
                handleDiningPOST($conn,$body,$customerID);
                break;
            case 'spa':
                handleSpaPOST($conn,$body,$customerID);
                break;
            case 'gym':
                handleGymPOST($conn,$body,$customerID);
                break;
            case 'conference':
                handleConferencePOST($conn,$body,$customerID);
                break;
            case 'tourism':
                handleTourismPOST($conn,$body,$customerID);
                break;
            case 'transport':
                handleTransportPOST($conn,$body,$customerID);
                break;
            default:
                http_response_code(400);
                echo json_encode(["message" => "invalid reqCategory parameter $reqCategory"]);
                break;
        }
        break;

    case 'GET':
        // request url should be: ...../api.php?category=...
        header('Content-Type: application/json');
        $reqCategory = $_GET["category"];

        switch ($reqCategory) {
            case 'all':
                handleAllPendingRequestGET($conn);
                break;
            case 'room':
            case 'dining':
            case 'spa':
            case 'gym':
            case 'conference':
            case 'tourism':
            case 'transport':
                handleTypePendingRequestGET($conn,$reqCategory);
                break;
            default:
                http_response_code(400);
                echo json_encode(["message" => "Invalid category parameter $reqCategory"]);
                break;
        }
        break;

    case 'DELETE':
        // request url should be: ...../api.php?category=...&id=...
        header('Content-Type: application/json');
        $reqCategory = $_GET["category"] ?? null;
        $reqID = $_GET["id"] ?? null;
        if ($reqID == null || !ctype_digit($reqID)) {
            http_response_code(400); // Bad Request
            echo json_encode(['error' => 'Invalid id']);
            exit;
        }
        $reqTypes = ["room", "dining", "spa", "gym", "conference", "tourism", "transport"];
        if ($reqCategory == null || !in_array($reqCategory, $reqTypes, true)) {
            http_response_code(400);
            echo json_encode(['error' => 'Invalid category parameter']);
            exit;
        }
        DeleteRequest($conn,$reqCategory,$reqID);
        break;
}
