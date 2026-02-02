<?php

function handleRequestDELETE(mysqli $conn,string $reqCategory,string $reqStatus,int|null $reqID,string|null $reqDate) {
    try {
        $table = $reqCategory;
        if($reqStatus == "pending") 
            $table .= "_req";
        else if($reqStatus == "approved")
            $table .= "_app";
        
        if(is_null($reqDate)) {
            $sql = "DELETE FROM $table WHERE req_id = ?";
            $conn->execute_query($sql,[$reqID]);
        }
        else {
            if($reqStatus === "pending") {
                switch($reqCategory) {
                    case 'conference':
                    case 'dining':
                    case 'spa':
                    case 'tourism':
                    case 'transport':
                        $sql = "DELETE FROM $table WHERE preferred_date < ?";
                        break;
                    case 'room':
                    case 'gym':
                        $sql = "DELETE FROM $table WHERE start_date < ?";
                        break;    
                                
                }
                $conn->execute_query($sql,[$reqDate]);
            }
            else {
                switch($reqCategory) {
                    case 'conference':
                    case 'dining':
                    case 'spa':
                    case 'tourism':
                    case 'transport':
                        $sql = "DELETE FROM $table WHERE reservation_date < ?";
                        break;
                    case 'room':
                    case 'gym':
                        $sql = "DELETE FROM $table WHERE end_date < ?";
                        break;  
                }
                $conn->execute_query($sql,[$reqDate]);
            }
        }

        http_response_code(200);
        echo json_encode(["message" => "Request(s) deleted successfully"]);
    }
    catch(Exception $err) {
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside" . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
    }
}