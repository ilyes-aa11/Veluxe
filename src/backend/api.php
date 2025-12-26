<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

include __DIR__ . "/database.php";
include __DIR__ . "/utils/customersUtils.php";
include __DIR__ . "/utils/servicesUtils.php";
include __DIR__ . "/routes/PostRequestHandler.php";
include __DIR__ . "/routes/GetRequestHandler.php";
include __DIR__ . "/routes/DeleteRequestHandler.php";
include __DIR__ . "/routes/PutRequestHandler.php";
include __DIR__ . "/utils/mailSender.php";

$method = $_SERVER['REQUEST_METHOD'];

function authenticateAdmin() {
    session_start();
    if(!isset($_SESSION['ADMIN_AUTH']) || $_SESSION['ADMIN_AUTH'] != true) {
        http_response_code(401);
        echo json_encode(['message' => 'Only users with admin priviliges has access to this resource']);
        exit;
    }
}

switch ($method) {
    case 'POST':
        // for more info about how should the request be structured see ./JsonTemplates/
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
        authenticateAdmin();
        /* 
        for requests : ...../api.php?category=...&status=...
        for customers: .../api.php?category=customer&id=value|null
        to get all customers dont specify a value for id
        */
        $reqCategory = $_GET["category"];

        switch ($reqCategory) {
            case 'all':
                $reqStatus = $_GET["status"] ?? null;
                if(!in_array($reqStatus,["pending","approved","all"],true)) {
                    http_response_code(400);
                    echo json_encode(["message" => "Invalid parameter status: '$reqStatus'"]);
                }
                else {
                    handleAllRequestGET($conn,$reqStatus);
                }
                break;
            case 'room':
            case 'dining':
            case 'spa':
            case 'gym':
            case 'conference':
            case 'tourism':
            case 'transport':
                $reqStatus = $_GET["status"] ?? null;
                if(!in_array($reqStatus,["pending","approved","all"],true)) {
                    http_response_code(400);
                    echo json_encode(["message" => "Invalid parameter $reqStatus"]);
                }
                else {
                    handleTypeRequestGET($conn,$reqCategory,$reqStatus);
                }
                break;
            case 'customer':
                handleCustomerGET($conn,$_GET['id'] ?? null);
                break;
            default:
                http_response_code(400);
                echo json_encode(["message" => "Invalid category parameter $reqCategory"]);
                break;
        }
        break;

    case 'DELETE':
        authenticateAdmin();
        // request url should be: ...../api.php?category=...&status=...&id=...
        $reqCategory = $_GET["category"] ?? null;
        $reqStatus = $_GET["status"] ?? null;
        $reqID = $_GET["id"] ?? null;
        if ($reqCategory == null || $reqStatus == null || $reqID == null || !ctype_digit($reqID)) {
            http_response_code(400); // Bad Request
            echo json_encode(['error' => 'Bad query parameters']);
            exit;
        }
        $reqTypes = ["room", "dining", "spa", "gym", "conference", "tourism", "transport"];
        $reqStats = ["pending","approved"];
        if (!in_array($reqCategory, $reqTypes, true)) {
            http_response_code(400);
            echo json_encode(['error' => 'Invalid category parameter']);
            exit;
        }
        if (!in_array($reqStatus, $reqStats, true)) {
            http_response_code(400);
            echo json_encode(['error' => "Invalid status parameter $reqStatus"]);
            exit;
        }
        handlePendingRequestDELETE($conn,$reqCategory,$reqStatus,$reqID);
        break;

    case 'PUT':
        authenticateAdmin();
        $rawBody = file_get_contents("php://input");
        $body = json_decode($rawBody,true);

        $reqCategory = $body["reqCategory"];
        $reqID = $body["reqID"] ?? null;
        $action = $body["action"];
        if(!in_array($reqCategory,["room", "dining", "spa", "gym", "conference", "tourism", "transport"])) {
            http_response_code(400);
            echo json_encode([
                "error" => "Invalid body argument in 'reqCategory': $reqCategory"]);
            exit;
        }
        if(!in_array($action,["approve","reject"])) {
            http_response_code(400);
            echo json_encode([
                "error" => "Invalid body argument in 'action': $action value must be either 'approve' or 'reject'"
            ]);
            exit;
        }
        if($reqID == null) {
            http_response_code(400);
            echo json_encode([
                "error" => "Invalid body argument in 'reqID' must not be null"]);
            exit;
        }
        $request = getPendingRequestByID($conn,$reqCategory,$reqID);
        if($request == null) {
            http_response_code(400);
            echo json_encode([
                "error" => "No pending request with category $reqCategory was found with id $reqID"
            ]);
            exit;
        }
        switch($reqCategory) {
            case 'room':
                handleRoomPUT($conn,$request,$action);
                break;
            case 'dining':
                handleDiningPUT($conn,$request,$action);
                break;
            case 'spa':
                handleSpaPUT($conn,$request,$action);
                break;
            case 'gym':
                handleGymPUT($conn,$request,$action);
                break;
            case 'conference': 
                handleConferencePUT($conn,$request,$action);
                break;
            case 'tourism':
                handleTourismPUT($conn,$request,$action);
                break;
            case 'transport':
                handleTransportPUT($conn,$request,$action);
                break;
        }
        break;

    case 'OPTIONS':
        http_response_code(200);
        break;
    default:
        http_response_code(405); // METHOD NOT ALLOWED
        echo json_encode(['error' => "Unsupported HTTP request method type must be POST,GET,DELETE,PUT"]);
        break;
}