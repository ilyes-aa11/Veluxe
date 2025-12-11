<?php

function getPendingRequestByID(mysqli $conn,string $category,int $id) {
    try {
        $table = $category . "_req";
        $sql = "SELECT * FROM $table WHERE req_id = ?";
        $res = $conn->execute_query($sql,[$id]);
        return $res->fetch_assoc();
    }
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
        exit;
    }
}

function findAvailableRoom(mysqli $conn,string $startDate,string $endDate,string $type): int|null {
    try {
        $sql = "SELECT *
        FROM room AS r
        WHERE room_type = ? AND NOT EXISTS (
            SELECT *
            FROM room_app AS ra
            WHERE ra.room_id = r.room_id
            AND ra.start_date < ?
            AND ra.end_date > ?
        )
        LIMIT 1";
        $res = $conn->execute_query($sql,[$type,$endDate,$startDate]);
        $row = $res->fetch_assoc();
        if($row === null) return null;
        return $row["room_id"];
    }
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
        exit;
    }
}

function findAvailableConferenceRoom(mysqli $conn,string $date) {
    try {
        $sql = "SELECT * FROM conference_room AS cr
        WHERE NOT EXISTS (
            SELECT * FROM conference_app AS ca
            WHERE ca.room_id = cr.room_id AND ca.reservation_date = ?
        )
        LIMIT 1";
        $res = $conn->execute_query($sql,[$date]);
        $row = $res->fetch_assoc();
        if($row == null) return null;
        return $row["room_id"];
    }
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
        exit;
    }
}

function findAvailableTable(mysqli $conn,string $date,string $partySize) {
    try {
        $sql = "SELECT dt.table_id, dt.table_capacity
        FROM dining_table AS dt
        WHERE dt.table_capacity >= ?
        AND NOT EXISTS (
            SELECT 1
            FROM dining_app AS da
            WHERE da.table_id = dt.table_id
            AND da.reservation_date = ?
        )
        ORDER BY dt.table_capacity ASC
        LIMIT 1";

        $res = $conn->execute_query($sql,[$partySize,$date]);
        $table = $res->fetch_assoc();
        if($table == null) return null;
        return $table["table_id"];
    }
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
        exit;
    }
}

function findAvailableCar(mysqli $conn,string $date,string $type) {
    try {
        $sql = "SELECT *
        FROM car AS c
        WHERE car_type = ? AND NOT EXISTS (
            SELECT 1 
            FROM transport_app AS ta
            WHERE ta.car_id = c.car_id AND ta.reservation_date = ?
        )
        LIMIT 1";
        $res = $conn->execute_query($sql,[$type,$date]);
        $row = $res->fetch_assoc();
        if($row == null) return null;
        return $row["car_id"];
    }
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
        exit;
    }
}