<?php

function getCustomerID(mysqli $conn,string $ssn) : string|null {
    try {
        $sql = "SELECT * FROM customers WHERE ssn = ?";
        $res = $conn->execute_query($sql,[$ssn]);
        $row = $res->fetch_assoc();
        if($row == null) return null;
        return $row["cus_id"];
    }
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
        exit;
    }
}

function getCustomerByID(mysqli $conn,int $id) {
    try {
        $sql = "SELECT * FROM customers WHERE cus_id = ?";
        $res = $conn->execute_query($sql, [$id]);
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

function getAllCustomers(mysqli $conn) {
    try {
        $sql = "SELECT * FROM customers";
        $res = $conn->execute_query($sql);
        return $res->fetch_all(MYSQLI_ASSOC);
    }
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
        exit;
    }
} 

function createCustomer(mysqli $conn,string $ssn,string $firstName,string $lastName,string $email,string $phone) : string {
    try {
        $sql = "INSERT INTO customers (ssn,first_name,last_name,email,phone_number) VALUES (?,?,?,?,?)";
        $conn->execute_query($sql,[$ssn,$firstName,$lastName,$email,$phone]);

        $sql = "SELECT cus_id FROM customers WHERE ssn = ?";
        $res = $conn->execute_query($sql,[$ssn]);
        $row = $res->fetch_assoc();

        return $row["cus_id"];
    }
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
        exit;
    }
   
}