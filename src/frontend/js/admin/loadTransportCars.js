const table = document.getElementsByClassName('table')[1]
const totalCount = document.getElementById('total-cars-count')
const availableCount = document.getElementById('available-cars-count')
const reservedCount = document.getElementById('reserved-cars-count')
const apiURL = "http://localhost:3000/backend/api.php"

async function loadAllCars() {
    try {
        let tableHTML = 
        `<div class="table-row">
            <p>Car N°</p>
            <p>Car Type</p>
            <p>Status</p>
            <p>Customer</p>
            <p style="text-align: center;">Reservation Duration</p>
        </div>`;
        let resp = await fetch(`${apiURL}?category=car&status=available`)
        if(resp.ok) {
            let data = await resp.json()
            for(let row of data) {
                let rowHTML = 
                `
                <div class="table-row">
                    <p>${row.car_id}</p>
                    <p>${row.car_type}</p> 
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
        resp = await fetch(`${apiURL}?category=car&status=reserved`)
        if(resp.ok) {
            let data = await resp.json()
            for(let row of data) {
                let rowHTML = 
                `
                <div class="table-row">
                    <p>${row.car_id}</p>
                    <p>${row.car_type}</p> 
                    <p class="status-reserved">Reserved</p>
                    <p>${row.last_name} ${row.first_name}</p>
                    <p style="text-align: center;">${row.reservation_date}</p>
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

        table.innerHTML = tableHTML 
    }
    catch(e) {
        alert("Something went wrong while trying to load Hotel rooms")
        console.error(e)
    }
}

loadAllCars()