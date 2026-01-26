<?php

function handleRoomPOST(mysqli $conn,$body,$customerID) {
    try {
        $roomtype = $body["roomType"];
        $startdate = $body["startDate"];
        $enddate = $body["endDate"];
        $notes = $body["notes"] ?? null;
    
        // add the request to the table
        $sql = "INSERT INTO room_req (room_type,start_date,end_date,notes,cus_id)
        VALUES (?,?,?,?,?)";
        $conn->execute_query($sql,[$roomtype,$startdate,$enddate,$notes,$customerID]);
        http_response_code(200);
        echo json_encode(["message" => 'Request registered successfully']);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleDiningPOST(mysqli $conn,$body,$customerID) {
    try {
        $guestNum = $body["guestNumber"];
        $preferredDate = $body["preferredDate"];
        $notes = $body["notes"] ?? null;
    
        // add the request to the table
        $sql = "INSERT INTO dining_req (guest_num,preferred_date,notes,cus_id)
        VALUES (?,?,?,?)";
        $conn->execute_query($sql,[$guestNum,$preferredDate,$notes,$customerID]);
        http_response_code(200);
        echo json_encode(['message' => 'Request registered successfully']); 
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleSpaPOST(mysqli $conn,$body,$customerID) {
    try {
        $preferredDate = $body["preferredDate"];
        $notes = $body["notes"] ?? null;
    
        $sql = "INSERT INTO spa_req (preferred_date,notes,cus_id) 
        VALUES (?,?,?)";
        $conn->execute_query($sql,[$preferredDate,$notes,$customerID]);
        http_response_code(200);
        echo json_encode(["message" => 'Request registered successfully']);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleGymPOST(mysqli $conn,$body,$customerID) {
    try {
        $startDate = $body["startDate"];
        $endDate = $body["endDate"];
        $notes = $body["notes"] ?? null;

        $sql = "INSERT INTO gym_req (start_date,end_date,notes,cus_id)
        VALUES (?,?,?,?)";
        $conn->execute_query($sql,[$startDate,$endDate,$notes,$customerID]);
        http_response_code(200);
        echo json_encode(["message" => 'Request registered successfully']);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleConferencePOST(mysqli $conn,$body,$customerID) {
    try {
        $preferredDate = $body["preferredDate"];
        $notes = $body["notes"] ?? null;

        $sql = "INSERT INTO conference_req (preferred_date,notes,cus_id)
        VALUES (?,?,?)";
        $conn->execute_query($sql,[$preferredDate,$notes,$customerID]);
        http_response_code(200);
        echo json_encode(["message" => 'Request registered successfully']);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleTourismPOST(mysqli $conn,$body,$customerID) {
    try {
        $preferredDate = $body["preferredDate"];
        $notes = $body["notes"] ?? null;

        $sql = "INSERT INTO tourism_req (preferred_date,notes,cus_id)
        VALUES (?,?,?)";
        $conn->execute_query($sql,[$preferredDate,$notes,$customerID]);
        http_response_code(200);
        echo json_encode(["message" => 'Request registered successfully']);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleTransportPOST(mysqli $conn,$body,$customerID) {
    try {
        $carType = $body["carType"];
        $preferredDate = $body["preferredDate"];
        $notes = $body["notes"] ?? null;

        $sql = "INSERT INTO transport_req (car_type,preferred_date,notes,cus_id)
        VALUES (?,?,?,?)";
        $conn->execute_query($sql,[$carType,$preferredDate,$notes,$customerID]);
        http_response_code(200);
        echo json_encode(["message" => 'Request registered successfully']);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}