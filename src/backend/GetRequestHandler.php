<?php

function handleTypePendingRequestGET(mysqli $conn,string $type) {
    // $type in {room, dining, ...}
    try {
        $tableName = $type . "_req";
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

function handleAllPendingRequestGET(mysqli $conn) { // gets all the pending requests
    try {
        $tableNames = array("room_req","dining_req","spa_req","gym_req","conference_req","tourism_req","transport_req");
        $selects = array();
        foreach($tableNames as $table) {
            $reqCategory = explode('_', $table)[0];
            $sql = "SELECT '$reqCategory' AS req_category, req_id, creation_date, notes, $table.cus_id, first_name, last_name, email, phone_number
            FROM $table JOIN customers
            ON $table.cus_id = customers.cus_id";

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