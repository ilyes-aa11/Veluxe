<?php

function handlePendingRequestDELETE(mysqli $conn,string $reqCategory,string $reqStatus,int $reqID) {
    try {
        $table = $reqCategory;
        if($reqStatus == "pending") 
            $table .= "_req";
        else if($reqStatus == "approved")
            $table .= "_app";
        else 
            $table .= "_rjc";
        
        $sql = "DELETE FROM $table WHERE req_id = ?";
        $conn->execute_query($sql,[$reqID]);

        http_response_code(200);
        echo json_encode(["message" => "Request deleted successfully"]);
    }
    catch(mysqli_sql_exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}