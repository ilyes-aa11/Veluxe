import { adminBtnUtils } from "./adminButtons.js";

const table = document.getElementsByClassName("table")[0];
const totalCountEl = document.getElementById("total-req");
const pendingCountEl = document.getElementById("pending-req");
const approvedCountEl = document.getElementById("approved-req");
const apiURL = "http://localhost:3000/backend/api.php"

const tableDefaultHTML = 
`
<div class="table-row">
    <p>Guest Name</p>
    <p>Service Type</p>
    <p>Requested/Approved At</p>
    <p>Status</p>
    <p>Actions</p>
</div>
`

table.innerHTML = tableDefaultHTML

async function fetchRequests(type,status,date = null) {
    try {
        let queryString
        if(date) {
            queryString = `category=${type}&status=${status}&datetime=${date}`
        }
        else {
            queryString = `category=${type}&status=${status}`
        }
        let response = await fetch(`${apiURL}?${queryString}`)
        if(response.ok) {
            let data = await response.json()
            return data;
        }
    }
    catch(err) {
        console.error(err)
    }
}

export async function loadTypePendingRequests(requestCategory,date = null) {
    try {
        let totalRequests = await fetchRequests(requestCategory, 'pending', date)
        for (let row of totalRequests) {
            let rowHTML = `
            <div class="table-row">
                <p style="display: none;">${row.req_id}</p>
                <p style="display: none;">${row.cus_id}</p>
                <p>${row.last_name.charAt(0).toUpperCase() + row.last_name.slice(1)} ${row.first_name.charAt(0).toUpperCase() + row.first_name.slice(1)}</p>
                <p class="service-type-${requestCategory}">${requestCategory.charAt(0).toUpperCase() + requestCategory.slice(1)}</p>
                <p>${row.creation_date}</p>
                <p class="status-pending">Pending</p>
                <div class="table-column-action">
                    <button class="action-btn action-view">👁 View</button>
                    <button class="action-btn action-approve">Approve</button>
                    <button class="action-btn action-reject">Reject</button>
                </div>
                <p style="display: none">${row.notes}</p>
                <p style="display: none">${row.preferred_date ?? "null"}</p>
                <p style="display: none">${row.start_date ?? "null"}</p>
                <p style="display: none">${row.end_date ?? "null"}</p>
            `;
            switch(requestCategory) {
                case 'room':
                    rowHTML += 
                    `
                        <p style="display: none">${row.room_type}</p>
                    </div>
                    `
                    break;
                case 'dining':
                    rowHTML += 
                    `
                        <p style="display: none">${row.guest_num}</p>
                    </div>
                    `
                    break;
                case 'transport':
                    rowHTML += 
                    `
                        <p style="display: none">${row.car_type}</p>
                    </div>
                    `
                    break;
                default:
                    rowHTML += `</div>`
                    break;
            }
            table.insertAdjacentHTML('beforeend', rowHTML);

            const newRow = table.lastElementChild;

            const approveBtn = newRow.querySelector('.action-approve');
            const rejectBtn = newRow.querySelector('.action-reject');
            const viewBtn = newRow.querySelector('.action-view');
            
            if(approveBtn) {
                approveBtn.addEventListener('click', () => {
                    adminBtnUtils.actionBtnHandler(approveBtn)
                });
            }
            if(rejectBtn) {
                rejectBtn.addEventListener('click', () => {
                    adminBtnUtils.actionBtnHandler(rejectBtn)
                });
            }
            if(viewBtn) {
                viewBtn.addEventListener('click', () => {
                    adminBtnUtils.viewBtnHandler(viewBtn)
                });
            }

            totalCountEl.textContent = Number(totalCountEl.textContent) + 1
            pendingCountEl.textContent = Number(pendingCountEl.textContent) + 1
        }
        
        if(totalRequests.length > 0) {
            return totalRequests[0].creation_date
        }
        return null
    }
    catch(err) {
        console.error(err)
        alert("ERROR: Something went wrong while fetching pending requests")
    }
}

export async function loadTypeApprovedRequests(requestCategory) {
    try {
        let totalRequests = await fetchRequests(requestCategory,'approved')
        for (let row of totalRequests) {
            const rowHTML = `
            <div class="table-row">
                <p style="display: none;">${row.req_id}</p>
                <p style="display: none;">${row.cus_id}</p>
                <p>${row.last_name.charAt(0).toUpperCase() + row.last_name.slice(1)} ${row.first_name.charAt(0).toUpperCase() + row.first_name.slice(1)}</p>
                <p class="service-type-${requestCategory}">${requestCategory.charAt(0).toUpperCase() + requestCategory.slice(1)}</p>
                <p>${row.approved_date}</p>
                <p class="status-approved">Approved</p>
                <div class="table-column-action">
                    <button class="action-btn action-view">👁 View</button>
                </div>
                <p style="display: none">${row.reservation_date ?? "null"}</p>
                <p style="display: none">${row.start_date ?? "null"}</p>
                <p style="display: none">${row.end_date ?? "null"}</p>
            </div>
            `;

            table.insertAdjacentHTML('beforeend', rowHTML);
            
            const newRow = table.lastElementChild;
            const viewBtn = newRow.querySelector('.action-view');

            if(viewBtn) {
                viewBtn.addEventListener('click', () => {
                    adminBtnUtils.viewBtnHandler(viewBtn)
                });
            }
    
            totalCountEl.textContent = Number(totalCountEl.textContent) + 1
            approvedCountEl.textContent = Number(approvedCountEl.textContent) + 1
        }

    }
    catch(err) {
        console.error(err)
        alert("ERROR: Something went wrong while fetching approved requests")
    }
}

export function syncRequests(requestCategories, refreshRate) {
    const categories = Array.isArray(requestCategories) ? requestCategories : [requestCategories];
    let isSyncing = false;

    async function deleteExpired(category, status, today) {
        const queryString = `category=${category}&status=${status}&date=${today}`
        const resp = await fetch(`${apiURL}?${queryString}`, { method: "DELETE" })
        if(!resp.ok) {
            const data = await resp.json()
            console.error(data)
        }
    }

    async function runSync() {
        if (isSyncing) return;
        isSyncing = true;

        try {
            const today = new Date().toISOString().split('T')[0];
            for (const category of categories) {
                await deleteExpired(category, "pending", today);
                await deleteExpired(category, "approved", today);
            }

            table.innerHTML = tableDefaultHTML
            totalCountEl.textContent = "0"
            pendingCountEl.textContent = "0"
            approvedCountEl.textContent = "0"

            for (const category of categories) {
                await loadTypePendingRequests(category)
                await loadTypeApprovedRequests(category)
            }
        }
        catch(err) {
            alert("Something went wrong while trying to sync requests")
            console.error(err)
        }
        finally {
            isSyncing = false;
        }
    }

    runSync();
    return setInterval(runSync, refreshRate);
}