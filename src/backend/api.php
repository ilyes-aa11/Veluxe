<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

require_once __DIR__ . "/database.php";
require_once __DIR__ . "/utils/customersUtils.php";
require_once __DIR__ . "/utils/servicesUtils.php";
require_once __DIR__ . "/routes/PostRequestHandler.php";
require_once __DIR__ . "/routes/GetRequestHandler.php";
require_once __DIR__ . "/routes/DeleteRequestHandler.php";
require_once __DIR__ . "/routes/PutRequestHandler.php";
require_once __DIR__ . "/utils/mailSender.php";
require_once __DIR__ . "/utils/auth.php";

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'POST':
        // for more info about how should the request be structured see ./JsonTemplates/
        $rawBody = file_get_contents("php://input");
        $body = json_decode($rawBody,true);
        // checking whether the body contains the customer info
        if(!isset($body["ssn"]) || !isset($body["firstName"]) || !isset($body["lastName"]) || !isset($body["phone"]) || !isset($body["email"])) {
            http_response_code(400);
            echo json_encode(["error" => "Request body missing information"]);
            exit;
        }
        $customerID = getCustomerID($conn,$body);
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
        for requests : /api.php?category=...&status=pending|approved&datetime=...|null

        for customers: /api.php?category=customer&id=value|null
        to get all customers dont specify a value for id

        for dining tables: /api.php?category=table&status=available|reserved

        for hotel rooms: /api.php?category=hotelroom&status=available|reserved

        for conference rooms /api.php?category=conferenceroom&status=available|reserved

        for transport cars /api.php?category=car&status=available|reserved
        */
        if(isset($_GET["category"])) {
            $reqCategory = $_GET["category"];
        }
        else {
            $reqCategory = null;
        }

        switch ($reqCategory) {
            case 'all':
                $reqStatus = $_GET["status"] ?? null;
                if(!in_array($reqStatus,["pending","approved"],true)) {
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
                $reqDate = $_GET["datetime"] ?? null;
                if(!in_array($reqStatus,["pending","approved"],true)) {
                    http_response_code(400);
                    echo json_encode(["message" => "Invalid parameter $reqStatus"]);
                }
                else if($reqDate !== null && 
                (DateTime::createFromFormat('Y-m-d H:i:s', $reqDate) == false || DateTime::createFromFormat('Y-m-d H:i:s', $reqDate)->format('Y-m-d H:i:s') !== $reqDate)) {
                    http_response_code(400);
                    echo json_encode(["error" => "Invalid parameter for 'datetime' $reqDate"]);
                }
                else {
                    handleTypeRequestGET($conn,$reqCategory,$reqStatus,$reqDate);
                }
                break;
            case 'customer':
                handleCustomerGET($conn,$_GET['id'] ?? null);
                break;
            case 'table':
                $status = $_GET["status"];
                if($status == "available") {
                    handleAvailableTableGET($conn);
                }
                else if($status == "reserved") {
                    handleReservedTableGET($conn);
                }
                else {
                    http_response_code(400);
                    echo json_encode(["error" => "Invalid query parameter status: " . $status]);
                }
                break;
            case 'hotelroom':
                $status = $_GET["status"];
                if($status == "available") {
                    handleAvailableRoomGET($conn);
                }
                else if($status == "reserved") {
                    handleReservedRoomGET($conn);
                }
                else {
                    http_response_code(400);
                    echo json_encode(["error" => "Invalid query parameter status: " . $status]);
                }
                break;
            case 'conferenceroom':
                $status = $_GET["status"];
                if($status == "available") {
                    handleAvailableConferenceRoomGET($conn);
                }
                else if($status == "reserved") {
                    handleReservedConferenceRoomGET($conn);
                }
                else {
                    http_response_code(400);
                    echo json_encode(["error" => "Invalid query parameter status: " . $status]);
                }
                break;
            case 'car':
                $status = $_GET["status"];
                if($status == "available") {
                    handleAvailableCarGET($conn);
                }
                else if($status == "reserved") {
                    handleReservedCarGET($conn);
                }
                else {
                    http_response_code(400);
                    echo json_encode(["error" => "Invalid query parameter status: " . $status]);
                }
                break;
            default:
                http_response_code(400);
                echo json_encode(["message" => "Invalid category parameter $reqCategory"]);
                break;
        }
        break;

    case 'DELETE':
        authenticateAdmin();
        // request url should be: ...../api.php?category=...&status=...&id=...&date=...
        // either provide id param to delete the request by id OR provide date to delete all requests that are expired
        $reqCategory = $_GET["category"] ?? null;
        $reqStatus = $_GET["status"] ?? null;
        $reqID = $_GET["id"] ?? null;
        $reqDate = $_GET["date"] ?? null;
        if ($reqCategory == null || $reqStatus == null) {
            http_response_code(400); // Bad Request
            echo json_encode(['error' => 'Bad query parameters must specify category and status']);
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
        if(!is_null($reqID) && !ctype_digit($reqID)) {
            http_response_code(400);
            echo json_encode(['error' => "Invalid ID parameter $reqID must be either null or a positive integer"]);
            exit;
        }
        if((is_null($reqID) && is_null($reqDate)) || (!is_null($reqID) && !is_null($reqDate))) {
            http_response_code(400);
            echo json_encode(['error' => "Invalid id/date parameter combination exaclty one must be not null"]);
            exit;
        }
        handleRequestDELETE($conn,$reqCategory,$reqStatus,$reqID,$reqDate);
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