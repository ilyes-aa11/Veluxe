<?php

function handleRoomPUT(mysqli $conn,$request,string $action) {
    try {
        if($action == "approve") {
            $roomID = findAvailableRoom($conn,
            $request["start_date"],$request["end_date"],
            $request["room_type"]);
            if($roomID == null) { // no available room was found
                http_response_code(200);
                echo json_encode([
                    "success" => false,
                    "message" => "No available room was found"
                ]);
            }
            
            else {
                $conn->begin_transaction();

                $sql = "DELETE FROM room_req WHERE req_id = ?";
                $conn->execute_query($sql,[$request["req_id"]]);

                $sql = "INSERT INTO room_app (room_id,start_date,end_date,cus_id)
                VALUES (?,?,?,?)";
    
                $conn->execute_query($sql,
                [$roomID,$request["start_date"],$request["end_date"],$request["cus_id"]]);
    
                $conn->commit();
                // compose and send an email
                notifyCustomer($conn,$request,'room');
                http_response_code(200);
                echo json_encode([
                    "success" => true,
                    "message" => "Request approved and room assigned successfully"
                ]);
            }
        }
        else {
            $conn->begin_transaction();
            $sql = "DELETE FROM room_req WHERE req_id = ?";
            $conn->execute_query($sql,[$request["req_id"]]);
            $conn->commit();
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Request rejected successfully"
            ]);
        }
    }
    catch(Exception $err) {
        $conn->rollback();
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
            exit;
    }
}

function handleDiningPUT(mysqli $conn,$request,string $action) {
    try {
        if($action == "approve") {
            $tableID = findAvailableTable($conn,$request["preferred_date"],$request["guest_num"]);
            if($tableID == null) {
                http_response_code(200);
                echo json_encode([
                    "success" => false,
                    "message" => "No available table was found"
                ]);
            }

            else {
                $conn->begin_transaction();

                $sql = "DELETE FROM dining_req WHERE req_id = ?";
                $conn->execute_query($sql,[$request["req_id"]]);

                $sql = "INSERT INTO dining_app (table_id,guest_num,reservation_date,cus_id)
                VALUES (?,?,?,?)";
                $conn->execute_query($sql, 
                [$tableID,$request["guest_num"],$request["preferred_date"],$request["cus_id"]]);

                $conn->commit();
                notifyCustomer($conn,$request,'dining');
                http_response_code(200);
                echo json_encode([
                    "success" => true,
                    "message" => "Request approved and table assigned successfully"
                ]);
            }
        }
        else {
            $conn->begin_transaction();
            $sql = "DELETE FROM dining_req WHERE req_id = ?";
            $conn->execute_query($sql,[$request["req_id"]]);
            $conn->commit();
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Request rejected successfully"
            ]);
        }
    }
    catch(Exception $err) {
        $conn->rollback();
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
            exit;
    }
}

function handleSpaPUT(mysqli $conn,$request,string $action) {
    try {
        if($action == "approve") {
            $conn->begin_transaction();

            $sql = "DELETE FROM spa_req WHERE req_id = ?";
            $conn->execute_query($sql,[$request["req_id"]]);

            $sql = "INSERT INTO spa_app (reservation_date,cus_id)
            VALUES (?,?)";
            $conn->execute_query($sql,[$request["preferred_date"],$request["cus_id"]]);

            $conn->commit();
            notifyCustomer($conn,$request,'spa');
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Request approved successfully"
            ]);
        }
        else {
            $conn->begin_transaction();
            $sql = "DELETE FROM spa_req WHERE req_id = ?";
            $conn->execute_query($sql,[$request["req_id"]]);
            $conn->commit();

            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Request rejected successfully"
            ]);
        }
    }
    catch(Exception $err) {
        $conn->rollback();
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
            exit;
    }
}

function handleGymPUT(mysqli $conn,$request,string $action) {
    try {
        if($action == "approve") {
            $conn->begin_transaction();

            $sql = "DELETE FROM gym_req WHERE req_id = ?";
            $conn->execute_query($sql, [$request["req_id"]]);

            $sql = "INSERT INTO gym_app (start_date,end_date,cus_id)
            VALUES (?,?,?)";
            $conn->execute_query($sql, [$request["start_date"],$request["end_date"],$request["cus_id"]]);

            $conn->commit();
            notifyCustomer($conn,$request,'gym');
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Request approved successfully"
            ]);
        }
        else {
            $conn->begin_transaction();
            $sql = "DELETE FROM gym_req WHERE req_id = ?";
            $conn->execute_query($sql, [$request["req_id"]]);
            $conn->commit();

            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Request rejected successfully"
            ]);
        }
    }
    catch(Exception $err) {
        $conn->rollback();
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
        exit;
    }
}

function handleConferencePUT(mysqli $conn,$request,string $action) {
    try {
        if($action == "approve") {
            $roomID = findAvailableConferenceRoom($conn,$request["preferred_date"]);
            if($roomID == null) {
                http_response_code(200);
                echo json_encode([
                    "success" => false,
                    "message" => "No available conference room was found"
                ]);
            }
            else {
                $conn->begin_transaction();

                $sql = "DELETE FROM conference_req WHERE req_id = ?";
                $conn->execute_query($sql,[$request["req_id"]]);

                $sql = "INSERT INTO conference_app (room_id,reservation_date,cus_id)
                VALUES (?,?,?)";
                $conn->execute_query($sql,[$roomID,$request["preferred_date"],$request["cus_id"]]);

                $conn->commit();
                notifyCustomer($conn,$request,'conference');
                http_response_code(200);
                echo json_encode([
                    "success" => true,
                    "message" => "Request approved and room was assigned successfully"
                ]);
            }
        }
        else {
            $conn->begin_transaction();
            $sql = "DELETE FROM conference_req WHERE req_id = ?";
            $conn->execute_query($sql,[$request["req_id"]]);
            $conn->commit();
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Request rejected successfully"
            ]);
        }
    }
    catch(Exception $err) {
        $conn->rollback();
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);

        error_log($err->getFile());
        error_log($err->getLine());
        error_log($err->getMessage());
        exit;
    }
}

function handleTourismPUT(mysqli $conn,$request,string $action) {
    try {
        if($action == "approve") {
            $conn->begin_transaction();

            $conn->execute_query("DELETE FROM tourism_req WHERE req_id = ?",[$request["req_id"]]);
            $sql = "INSERT INTO tourism_app (reservation_date,cus_id)
            VALUES (?,?)";
            $conn->execute_query($sql,[$request["preferred_date"],$request["cus_id"]]);

            $conn->commit();
            notifyCustomer($conn,$request,'tourism');
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Request approved successfully"
            ]);
        }
        else {
            $conn->begin_transaction();
            $conn->execute_query("DELETE FROM tourism_req WHERE req_id = ?",[$request["req_id"]]);
            $conn->commit();
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Request rejected successfully"
            ]);
        }
    }
    catch(Exception $err) {
        $conn->rollback();
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
        exit;
    }
}

function handleTransportPUT(mysqli $conn,$request,string $action) {
    try {
        if($action == "approve") {
            $carID = findAvailableCar($conn,$request["preferred_date"],$request["car_type"]);
            if($carID == null) {
                http_response_code(200);
                echo json_encode([
                    "success" => false,
                    "message" => "No car available at that date"
                ]);
            }
            else {
                $conn->begin_transaction();

                $sql = "DELETE FROM transport_req WHERE req_id = ?";
                $conn->execute_query($sql,[$request["req_id"]]);

                $sql = "INSERT INTO transport_app (car_id,reservation_date,cus_id)
                VALUES (?,?,?)";
                $conn->execute_query($sql,[$carID,$request["preferred_date"],$request["cus_id"]]);

                $conn->commit();
                notifyCustomer($conn,$request,'transport');
                http_response_code(200);
                echo json_encode([
                    "success" => true,
                    "message" => "Request approved and car assigned successfully"
                ]);
            }
        }
        else {
            $conn->begin_transaction();
            $sql = "DELETE FROM transport_req WHERE req_id = ?";
            $conn->execute_query($sql,[$request["req_id"]]);
            $conn->commit();

            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Request rejected successfully"
            ]);
        }
    }
    catch(Exception $err) {
        $conn->rollback();
        http_response_code(500);
        echo json_encode([
            "error" => "Something went wrong inside: " . $err->getFile() . " at line " . $err->getLine(),
            "errorMessage" => $err->getMessage()]);
        exit;
    }
}