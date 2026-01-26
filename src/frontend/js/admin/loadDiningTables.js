const table = document.getElementsByClassName('table')[1]
const reservedCount = document.getElementById('reserved-table-count')
const availableCount = document.getElementById('available-table-count')
const apiURL = "http://localhost:3000/backend/api.php"

async function loadAllTables() {
    try {
        let tableHTML = 
        `<div class="table-row">
        <p>Room N°</p>
        <p>Table Size</p>
        <p>Status</p>
        <p>Reservation Date</p>
        <p>Guest Name</p>
        <p style="text-align: right;"></p>
        </div>`;
        let resp = await fetch(`${apiURL}?category=table&status=available`)
        if(resp.ok) {
            let data = await resp.json()
            for(let row of data) {
                let rowHTML = 
                `
                <div class="table-row">
                    <p>${row.table_id}</p>
                    <p>${row.capacity}</p>
                    <p class="status-available">Available</p>
                    <p>None</p>
                    <p>None</p>
                </div>
                `;
                tableHTML += rowHTML;
                availableCount.textContent = Number(availableCount.textContent) + 1;
            }
        }
        else {
            console.error(resp.statusText);
            console.error(resp.body);
        }
        resp = await fetch(`${apiURL}?category=table&status=reserved`)
        if(resp.ok) {
            let data = await resp.json()
            for(let row of data) {
                let rowHTML = 
                `
                <div class="table-row">
                    <p>${row.table_id}</p>
                    <p>${row.capacity}</p>
                    <p class="status-reserved">Reserved</p>
                    <p>${row.reservation_date}</p>
                    <p>${row.last_name} ${row.first_name}</p>
                </div>
                `;
                tableHTML += rowHTML;
                reservedCount.textContent = Number(reservedCount.textContent) + 1;
            }
        }
        else {
            console.error(resp.statusText);
            console.error(resp.body);
        }

        table.innerHTML = tableHTML
    }
    catch(e) {
        alert("Something went wrong while trying to load Dining tables");
        console.error(e)
    }
}

loadAllTables()