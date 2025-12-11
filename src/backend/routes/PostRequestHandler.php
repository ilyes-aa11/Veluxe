<?php

function handleRoomPOST(mysqli $conn,$body,$customerID) {
    try {
        $roomtype = $body["roomType"];
        $startdate = $body["startDate"];
        $enddate = $body["endDate"];
        $creationdate = $body["creationDate"];
        $notes = $body["notes"] ?? null;
    
        // add the request to the table
        $sql = "INSERT INTO room_req (room_type,creation_date,start_date,end_date,notes,cus_id)
        VALUES (?,?,?,?,?,?)";
        $conn->execute_query($sql,[$roomtype,$creationdate,$startdate,$enddate,$notes,$customerID]);
        http_response_code(200);
        echo json_encode(["message" => 'Request registered successfully']);
    }
    catch(mysqli_sql_exception $err) {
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
        $creationDate = $body["creationDate"];
        $notes = $body["notes"] ?? null;
    
        // add the request to the table
        $sql = "INSERT INTO dining_req (guest_num,creation_date,preferred_date,notes,cus_id)
        VALUES (?,?,?,?,?)";
        $conn->execute_query($sql,[$guestNum,$creationDate,$preferredDate,$notes,$customerID]);
        http_response_code(200);
        echo json_encode(['message' => 'Request registered successfully']); 
    }
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleSpaPOST(mysqli $conn,$body,$customerID) {
    try {
        $creationDate = $body["creationDate"];
        $preferredDate = $body["preferredDate"];
        $notes = $body["notes"] ?? null;
    
        $sql = "INSERT INTO spa_req (creation_date,preferred_date,notes,cus_id) 
        VALUES (?,?,?,?)";
        $conn->execute_query($sql,[$creationDate,$preferredDate,$notes,$customerID]);
        http_response_code(200);
        echo json_encode(["message" => 'Request registered successfully']);
    }
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleGymPOST(mysqli $conn,$body,$customerID) {
    try {
        $creationDate = $body["creationDate"];
        $startDate = $body["startDate"];
        $endDate = $body["endDate"];
        $notes = $body["notes"] ?? null;

        $sql = "INSERT INTO gym_req (creation_date,start_date,end_date,notes,cus_id)
        VALUES (?,?,?,?,?)";
        $conn->execute_query($sql,[$creationDate,$startDate,$endDate,$notes,$customerID]);
        http_response_code(200);
        echo json_encode(["message" => 'Request registered successfully']);
    }
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleConferencePOST(mysqli $conn,$body,$customerID) {
    try {
        $creationDate = $body["creationDate"];
        $preferredDate = $body["preferredDate"];
        $notes = $body["notes"] ?? null;

        $sql = "INSERT INTO conference_req (creation_date,preferred_date,notes,cus_id)
        VALUES (?,?,?,?)";
        $conn->execute_query($sql,[$creationDate,$preferredDate,$notes,$customerID]);
        http_response_code(200);
        echo json_encode(["message" => 'Request registered successfully']);
    }
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleTourismPOST(mysqli $conn,$body,$customerID) {
    try {
        $creationDate = $body["creationDate"];
        $preferredDate = $body["preferredDate"];
        $notes = $body["notes"] ?? null;

        $sql = "INSERT INTO tourism_req (creation_date,preferred_date,notes,cus_id)
        VALUES (?,?,?,?)";
        $conn->execute_query($sql,[$creationDate,$preferredDate,$notes,$customerID]);
        http_response_code(200);
        echo json_encode(["message" => 'Request registered successfully']);
    }
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleTransportPOST(mysqli $conn,$body,$customerID) {
    try {
        $creationDate = $body["creationDate"];
        $carType = $body["carType"];
        $preferredDate = $body["preferredDate"];
        $notes = $body["notes"] ?? null;

        $sql = "INSERT INTO transport_req (creation_date,car_type,preferred_date,notes,cus_id)
        VALUES (?,?,?,?,?)";
        $conn->execute_query($sql,[$creationDate,$carType,$preferredDate,$notes,$customerID]);
        http_response_code(200);
        echo json_encode(["message" => 'Request registered successfully']);
    }
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}