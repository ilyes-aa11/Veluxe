<?php

function DeleteRequest($conn,$reqCategory,$reqID) {

    if(!$conn->execute_query("DELETE FROM {$reqCategory}_req WHERE req_id = $reqID")) {
        http_response_code(500);
        echo json_encode(["error" => "error while executing an sql query" . $conn->error]);
        exit;
    }
    http_response_code(200);
    echo json_encode(["message" => "request deleted successfully"]);
}