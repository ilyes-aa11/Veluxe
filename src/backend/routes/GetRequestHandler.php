<?php

function handleTypeRequestGET(mysqli $conn,string $type,string $status) {
    // $type in {room, dining, ...}
    try {
        $tableName = $type . (($status == "pending") ? "_req":"_app");
        $sql = "SELECT $tableName.*, ssn , first_name , last_name, email, phone_number
        FROM $tableName JOIN customers
        ON $tableName.cus_id = customers.cus_id;";
        $res = $conn->execute_query($sql);
        http_response_code(200);
        echo json_encode($res->fetch_all(MYSQLI_ASSOC));
    }
    catch(mysqli_sql_exception $err) {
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
                $sql = "SELECT '$reqCategory' AS req_category, req_id, creation_date, notes, $table.cus_id, first_name, last_name, email, phone_number
                FROM $table JOIN customers
                ON $table.cus_id = customers.cus_id";
            }
            else {
                $sql = "SELECT '$reqCategory' AS req_category, req_id, approved_date, $table.cus_id, first_name, last_name, email, phone_number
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
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}

function handleCustomerGET(mysqli $conn,int|null $cusID = null) {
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
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}
