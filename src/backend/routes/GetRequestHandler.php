<?php

function handleTypeRequestGET(mysqli $conn,string $type,string $status,string|null $date = null) {
    // $type in {room, dining, ...}
    try {
        $tableName = $type . (($status == "pending") ? "_req":"_app");
        $dateAttr = ($status == "pending") ? "creation_date":"approved_date";
        if(is_null($date)) {
            $sql = "SELECT $tableName.*, ssn , first_name , last_name, email, phone_number
            FROM $tableName JOIN customers
            ON $tableName.cus_id = customers.cus_id
            ORDER BY $dateAttr DESC";
            $res = $conn->execute_query($sql);
        }
        else {
            $sql = "SELECT $tableName.*, ssn , first_name , last_name, email, phone_number
            FROM $tableName JOIN customers
            ON $tableName.cus_id = customers.cus_id
            WHERE $dateAttr > ?
            ORDER BY $dateAttr DESC";
            $res = $conn->execute_query($sql,[$date]);
        }
        http_response_code(200);
        echo json_encode($res->fetch_all(MYSQLI_ASSOC));
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleAllRequestGET(mysqli $conn,string $status) { // gets all the pending requests
    try {
        if($status == "pending") {
            $tableNames = array("room_req","dining_req","spa_req","gym_req","conference_req","tourism_req","transport_req");
        }
        else {
            $tableNames = array("room_app","dining_app","spa_app","gym_app","conference_app","tourism_app","transport_app");
        }
        $selects = array();
        foreach($tableNames as $table) {
            $reqCategory = explode('_', $table)[0];
            if($status == "pending") {
                $sql = "SELECT '$reqCategory' AS req_category, req_id, creation_date, notes, $table.cus_id, ssn, first_name, last_name, email, phone_number
                FROM $table JOIN customers
                ON $table.cus_id = customers.cus_id";
            }
            else {
                $sql = "SELECT '$reqCategory' AS req_category, req_id, approved_date, $table.cus_id, ssn, first_name, last_name, email, phone_number
                FROM $table JOIN customers
                ON $table.cus_id = customers.cus_id";
            }

            array_push($selects,$sql); // adds the select query to the array of select statements
        }
        // glues the elements of the selects array with "UNION ALL" between them
        $sql = implode(" UNION ALL ", $selects); 
        $res = $conn->execute_query($sql);
        http_response_code(200);
        echo json_encode($res->fetch_all(MYSQLI_ASSOC));
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleCustomerGET(mysqli $conn,?int $cusID = null) {
    try {
        if ($cusID === null) {
            $rows = getAllCustomers($conn);
        }   
        else {
            $rows = getCustomerByID($conn,$cusID);
        }
        http_response_code(200);
        echo json_encode($rows);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleReservedTableGET(mysqli $conn) {
    try {
        $sql = "SELECT dt.table_id, dt.capacity, da.reservation_date, c.last_name, c.first_name
        FROM dining_table dt 
        JOIN dining_app da ON dt.table_id = da.table_id
        JOIN customers c ON da.cus_id = c.cus_id";

        $res = $conn->execute_query($sql);
        $rows = $res->fetch_all(MYSQLI_ASSOC);

        http_response_code(200);
        echo json_encode($rows);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleAvailableTableGET(mysqli $conn) {
    try {
        $sql = "SELECT table_id, capacity
        FROM dining_table dt
        WHERE NOT EXISTS (
            SELECT 1 
            FROM dining_app 
            WHERE table_id = dt.table_id
        )";

        $res = $conn->execute_query($sql);
        $rows = $res->fetch_all(MYSQLI_ASSOC);

        http_response_code(200);
        echo json_encode($rows);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleReservedRoomGET(mysqli $conn) {
    try {
        $sql = "SELECT r.room_id, r.room_type, ra.start_date, ra.end_date, c.last_name, c.first_name 
        FROM room r
        JOIN room_app ra ON r.room_id = ra.room_id
        JOIN customers c ON ra.cus_id = c.cus_id";

        $res = $conn->execute_query($sql);
        $rows = $res->fetch_all(MYSQLI_ASSOC);

        http_response_code(200);
        echo json_encode($rows);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleAvailableRoomGET(mysqli $conn) {
    try {
        $sql = "SELECT room_id, room_type FROM room r
        WHERE NOT EXISTS (
            SELECT 1 FROM room_app
            WHERE room_id = r.room_id
        )";

        $res = $conn->execute_query($sql);
        $rows = $res->fetch_all(MYSQLI_ASSOC);

        http_response_code(200);
        echo json_encode($rows);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleAvailableConferenceRoomGET(mysqli $conn) {
    try {
        $sql = "SELECT room_id FROM conference_room cr
        WHERE NOT EXISTS (
            SELECT 1 FROM conference_app
            WHERE room_id = cr.room_id
        )";

        $res = $conn->execute_query($sql);
        $rows = $res->fetch_all(MYSQLI_ASSOC);

        http_response_code(200);
        echo json_encode($rows);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleReservedConferenceRoomGET(mysqli $conn) {
    try {
        $sql = "SELECT cr.room_id, ca.reservation_date, c.last_name, c.first_name
        FROM conference_room cr
        JOIN conference_app ca ON cr.room_id = ca.room_id
        JOIN customers c ON ca.cus_id = c.cus_id";

        $res = $conn->execute_query($sql);
        $rows = $res->fetch_all(MYSQLI_ASSOC);

        http_response_code(200);
        echo json_encode($rows);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleAvailableCarGET(mysqli $conn) {
    try {
        $sql = "SELECT car_id, car_type FROM car cr
        WHERE NOT EXISTS (
            SELECT 1 FROM transport_app
            WHERE car_id = cr.car_id
        )";

        $res = $conn->execute_query($sql);
        $rows = $res->fetch_all(MYSQLI_ASSOC);

        http_response_code(200);
        echo json_encode($rows);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleReservedCarGET(mysqli $conn) {
    try {
        $sql = "SELECT cr.car_id, cr.car_type, ta.reservation_date, c.last_name, c.first_name
        FROM car cr
        JOIN transport_app ta ON cr.car_id = ta.car_id
        JOIN customers c ON ta.cus_id = c.cus_id";

        $res = $conn->execute_query($sql);
        $rows = $res->fetch_all(MYSQLI_ASSOC);

        http_response_code(200);
        echo json_encode($rows);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}