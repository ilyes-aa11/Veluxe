const table = document.getElementsByClassName('table')[1]
const totalCount = document.getElementById('total-rooms-count')
const availableCount = document.getElementById('available-rooms-count')
const reservedCount = document.getElementById('reserved-rooms-count')
const occupancy = document.getElementById('occupancy-percentage')
const apiURL = "http://localhost:3000/backend/api.php"

async function loadAllRooms() {
    try {
        let tableHTML = 
        `<div class="table-row">
            <p>Room N°</p>
            <p>Room Type</p>
            <p>Status</p>
            <p>Customer</p>
            <p style="text-align: center;">Reservation Duration</p>
        </div>`;
        let resp = await fetch(`${apiURL}?category=hotelroom&status=available`)
        if(resp.ok) {
            let data = await resp.json()
            for(let row of data) {
                let rowHTML = 
                `
                <div class="table-row">
                    <p>${row.room_id}</p>
                    <p>${row.room_type}</p> 
                    <p class="status-available">Available</p>
                    <p>None</p>
                    <p style="text-align: center;">None</p>
                </div>
                `
                tableHTML += rowHTML
                totalCount.textContent = Number(totalCount.textContent) + 1;
                availableCount.textContent = Number(availableCount.textContent) + 1;
            }
        }
        else {
            console.error(resp.statusText);
            console.error(resp.body);
        }
        resp = await fetch(`${apiURL}?category=hotelroom&status=reserved`)
        if(resp.ok) {
            let data = await resp.json()
            for(let row of data) {
                let rowHTML = 
                `
                <div class="table-row">
                    <p>${row.room_id}</p>
                    <p>${row.room_type}</p> 
                    <p class="status-reserved">Reserved</p>
                    <p>${row.last_name} ${row.first_name}</p>
                    <p style="text-align: center;">${row.start_date} To ${row.end_date}</p>
                </div>
                `
                tableHTML += rowHTML
                totalCount.textContent = Number(totalCount.textContent) + 1;
                reservedCount.textContent = Number(reservedCount.textContent) + 1;
            }
        }
        else {
            console.error(resp.statusText);
            console.error(resp.body);
        }

        occupancy.textContent = String(Math.fround(Number(reservedCount.textContent) * 100 / Number(totalCount.textContent))) + "%"
        occupancy.textContent = (Number(reservedCount.textContent) * 100 / Number(totalCount.textContent)).toFixed(2) + "%"
        table.innerHTML = tableHTML 
    }
    catch(e) {
        alert("Something went wrong while trying to load Hotel rooms")
        console.error(e)
    }
}

loadAllRooms();