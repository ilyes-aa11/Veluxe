<?php
    session_start();

    if(!isset($_SESSION['ADMIN_AUTH']) || $_SESSION['ADMIN_AUTH'] != true) {
        header("Location: admin_login.html");
        exit;
    }
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Room Management - Admin Dashboard</title>
    <link rel="stylesheet" href="../css/admin/admin.css">
</head>
<body>
    <div class="navigation">
        <div class="nav-top">
            <p id="title1">Admin Portal</p>
            <p id="title2">Velux Hotel</p>
        </div>
        <div class="nav-menu">
            <a href="adminDashboard.php">
                <button class="nav-btn" id="Dashboard">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
                    </svg>
                    Dashboard
                </button>
            </a>
            <a href="adminDining.php">
                <button class="nav-btn" id="dining">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.2-1.1-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z"/>
                    </svg>
                    Dining Reservations
                </button>
            </a>
            <a href="adminRooms.php">
                <button class="nav-btn" id="rooms" style="background-color: #3B82F6;color: white;">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/>
                    </svg>
                    Rooms
                </button>
            </a>
            <a href="adminGym.php">
                <button class="nav-btn" id="gym">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/>
                    </svg>
                    Gym
                </button>
            </a>
            <a href="adminSpa.php">
                <button class="nav-btn" id="spa">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 22c4.97 0 9-4.03 9-9-4.97 0-9 4.03-9 9zM5.6 10.25c0 1.38 1.12 2.5 2.5 2.5.53 0 1.01-.16 1.42-.44l-.02.19c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5l-.02-.19c.4.28.89.44 1.42.44 1.38 0 2.5-1.12 2.5-2.5 0-1.25-.93-2.3-2.14-2.46.24-.14.44-.33.59-.55.34-.49.4-1.12.15-1.67-.25-.55-.77-.94-1.39-1.04-.14-.02-.27-.03-.42-.03-.36 0-.7.09-1 .26-.03-.04-.06-.08-.09-.11C13.3 4.08 12.66 4 12 4s-1.3.08-1.61.39c-.03.03-.06.07-.09.11-.3-.17-.64-.26-1-.26-.15 0-.28.01-.42.03-.62.1-1.14.49-1.39 1.04-.25.55-.19 1.18.15 1.67.15.22.35.41.59.55-1.21.16-2.14 1.21-2.14 2.46 0 .1 0 .19.02.29-.55.25-.94.75-1.06 1.35-.11.55.01 1.12.37 1.56.27.33.63.52 1.03.58.27.04.54.02.81-.05-.04.08-.07.16-.1.25-.18.58-.13 1.21.19 1.74.29.47.76.78 1.29.85.14.02.27.03.41.03.43 0 .84-.14 1.18-.39.3.25.71.39 1.12.39z"/>
                    </svg>
                    Spa
                </button>
            </a>
            <a href="adminConference.php">
                <button class="nav-btn" id="conference">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 7h-4V5l-2-2h-4L8 5v2H4c-1.1 0-2 .9-2 2v5c0 .75.4 1.38 1 1.73V19c0 1.11.89 2 2 2h14c1.11 0 2-.89 2-2v-3.28c.59-.35 1-.99 1-1.72V9c0-1.1-.9-2-2-2zM10 5h4v2h-4V5zM4 9h16v5h-5v-3H9v3H4V9zm9 6h-2v-2h2v2zm6 4H5v-3h4v1h6v-1h4v3z"/>
                    </svg>
                    Conference Rooms
                </button>
            </a>
            <a href="adminTransport.php">
                <button class="nav-btn" id="transport">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
                    </svg>
                    Transport
                </button>
            </a>
            <a href="adminTourism.php">
                <button class="nav-btn" id="toursime">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                    Toursime
                </button>
            </a>
        </div>
        <div class="nav-bottom">
            <a href="admin_login.html">
                <button class="nav-btn" id="logout">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
                    </svg>
                    Log out
                </button>
            </a>   
        </div>
    </div>
    <div class="main-container">
        <div class="header">
            <div class="header-txt">
                <p>Admin User</p>
                <p style="color: gray;font-size: 0.8rem;">Velux@gmail.com</p>
            </div>
            <div class="header-logo">
                AU
            </div>
        </div>
        <div class="main-body">
            <div class="titles">
                <h2 style="font-weight: bold;">Room Management</h2>
                <p style="color: gray;">Manage room requests, upgrades, and special accommodations</p>
            </div>
            <div class="stats">
                <div class="stat-box">
                    <div class="stat-box-text">
                        <p>Room Requests</p>
                        <p class="stat-box-text-number" id="total-req">0</p>
                    </div>
                    <img src="../images/admin/bed.png" alt="">
                </div>
                <div class="stat-box">
                    <div class="stat-box-text">
                        <p>Pending</p>
                        <p class="stat-box-text-number" id="pending-req">0</p>
                    </div>
                    <img src="../images/admin/clock.png" alt="">
                </div>
                <div class="stat-box">
                    <div class="stat-box-text">
                        <p>Approved</p>
                        <p class="stat-box-text-number" id="approved-req">0</p>
                    </div>
                    <img src="../images/admin/mark.png" alt="">
                </div>
                <div class="stat-box">
                    <div class="stat-box-text">
                        <p>Rejected</p>
                        <p class="stat-box-text-number" id="rejected-req">0</p>
                    </div>
                    <img src="../images/admin/remove.png" alt="">
                </div>
                <div class="stat-box">
                    <div class="stat-box-text">
                        <p>Total Rooms</p>
                        <p class="stat-box-text-number" id="total-rooms-count">0</p>
                    </div>
                    <img src="../images/admin/bed.png" alt="">
                </div>
                <div class="stat-box">
                    <div class="stat-box-text">
                        <p>Available Rooms</p>
                        <p class="stat-box-text-number" id="available-rooms-count">0</p>
                    </div>
                    <img src="../images/admin/bed.png" alt="">
                </div>
                <div class="stat-box">
                    <div class="stat-box-text">
                        <p>Reserved Rooms</p>
                        <p class="stat-box-text-number" id="reserved-rooms-count">0</p>
                    </div>
                    <img src="../images/admin/bed.png" alt="">
                </div>
                <div class="stat-box">
                    <div class="stat-box-text">
                        <p>Occupancy</p>
                        <p class="stat-box-text-number" id="occupancy-percentage">0%</p>
                    </div>
                    <img src="../images/admin/bed.png" alt="">
                </div>
            </div>
            <div class="table">
                <div class="table-row">
                    <p>Guest Name</p>
                    <p>Service Type</p>
                    <p>Requested Date/Time</p>
                    <p>Status</p>
                    <p>Actions</p>
                </div>
            </div>
            <div class="table"></div>
        </div>
    </div>

    <div id="body-shadow"></div>
    <div id="pop-up">
        <div style="margin-bottom: 5vh;margin-top: 3vh;">
            <h3 style="font-size: 1.1rem;">Request Details</h3>
            <p style="color: gray;">Detailed information about this service request</p>
        </div>
        <div id="req-info">
            <div>
                <p style="color: gray;">Request ID</p>
                <p id="req-id">NULL</p>
            </div>
            <p>NULL</p>
        </div>
        <div style="margin-bottom: 2vh;">Guest Information</div>
        <div class="pop-up-grid" id="guest-info">
            <div class="info-cell" id="guest-name">
                <p class="info-title">Guest Name</p>
                <p class="info-info">NULL</p>
            </div>
            <div class="info-cell" id="guest-phone">
                <p class="info-title">Phone</p>
                <p class="info-info">NULL</p>
            </div>
            <div class="info-cell" id="guest-email">
                <p class="info-title">Email</p>
                <p class="info-info">NULL</p>
            </div>
            <div class="info-cell" id="guest-service">
                <p class="info-title">Service Type</p>
                <p>NULL</p>            
            </div>
        </div>
        <div style="margin-bottom: 2vh;">Request Details</div>
        <div class="pop-up-grid" id="req-details">
            <div class="info-cell" id="req-date-time">
                <p class="info-title">Requested Date & Time</p>
                <p class="info-info">NULL</p>
            </div>
            <div class="info-cell" id="created-at">
                <p class="info-title">Created At</p>
                <p class="info-info">NULL</p>
            </div>
        </div>
        <div id="special-notes">
            <p>Special Notes</p>
        </div>
        <div style="display: flex;justify-content: flex-end;gap: 5px;">
            <button class="pop-up-btn" id="pop-up-close">Close</button>
        </div>
    </div>
</body>
<script type="module" src="../js/admin/adminButtons.js"></script>
<script type="module">
    import { loadTypeRequests } from "../js/admin/loadRequest.js";
    loadTypeRequests("room")
</script>
<script src="../js/admin/loadRooms.js"></script>
</html>