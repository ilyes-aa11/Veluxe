import { adminBtnUtils } from "./adminButtons.js";

const table = document.getElementsByClassName("table")[0];
const totalCountEl = document.getElementById("total-req");
const pendingCountEl = document.getElementById("pending-req");
const approvedCountEl = document.getElementById("approved-req");
const rejectedCountEl = document.getElementById("rejected-req");
const apiURL = "http://localhost:3000/backend/api.php"

async function fetchRequests(type,status) {
    try {
        let response = await fetch(`${apiURL}?category=${type}&status=${status}`)
        if(response.ok) {
            let data = await response.json()
            return data;
        }
    }
    catch(err) {
        console.log(err)
    }
}

export function loadTypeRequests(requestCategory) {
    fetchRequests(requestCategory, 'pending')
    .then(totalRequests => {
        for (let req of totalRequests) {
            let row = document.createElement("div")
            row.className = "table-row"
            let reqID = document.createElement("p")
            let cusID = document.createElement("p")
            let cusName = document.createElement("p")
            let serviceType = document.createElement("p")
            let reqDate = document.createElement("p")
            let status = document.createElement("p")
            let actionHolder = document.createElement("div")
            let viewBtn = document.createElement("button")

            reqID.textContent = req.req_id
            reqID.style.display = 'none'
            cusID.textContent = req.cus_id;
            cusID.style.display = "none"
            cusName.textContent = req.last_name + ' ' + req.first_name
            serviceType.className = `service-type-${requestCategory}`
            serviceType.textContent = requestCategory.charAt(0).toUpperCase() + requestCategory.slice(1)
            reqDate.textContent = req.creation_date
            viewBtn.textContent = `👁 View`
            viewBtn.classList.add("action-btn", "action-view")
            actionHolder.classList.add("table-column-action")

            status.className = `status-pending`
            status.textContent = "Pending"
            let approveBtn = document.createElement('button')
            let rejectBtn = document.createElement('button')
            approveBtn.classList.add('action-btn', 'action-approve')
            approveBtn.textContent = 'Approve'
            rejectBtn.classList.add('action-btn', 'action-reject')
            rejectBtn.textContent = 'Reject'
            actionHolder.append(viewBtn, approveBtn, rejectBtn)
            if (pendingCountEl) pendingCountEl.textContent = Number(pendingCountEl.textContent || 0) + 1
            totalCountEl.textContent = Number(totalCountEl.textContent) + 1
            row.append(reqID, cusID, cusName, serviceType, reqDate, status, actionHolder)
            table.appendChild(row)
        }
    })
    .then(() => {
        document.querySelectorAll('.action-approve').forEach(btn => {
            btn.addEventListener('click',() => {adminBtnUtils.actionBtnHandler(btn)})
        })
        document.querySelectorAll('.action-reject').forEach(btn => {
            btn.addEventListener('click',() => {adminBtnUtils.actionBtnHandler(btn)})
        })
        document.querySelectorAll('.action-view').forEach(btn => {
            btn.addEventListener('click',() => {adminBtnUtils.viewBtnHandler(btn)})
        })
    })
    
    // Load approved requests from api
    fetchRequests(requestCategory,'approved')
    .then(totalRequests => {
        for (let req of totalRequests) {
            let row = document.createElement("div")
            row.className = "table-row"
            let reqID = document.createElement("p")
            let cusID = document.createElement("p")
            let cusName = document.createElement("p")
            let serviceType = document.createElement("p")
            let reqDate = document.createElement("p")
            let status = document.createElement("p")
            let actionHolder = document.createElement("div")
            let viewBtn = document.createElement("button")

            reqID.textContent = req.req_id
            reqID.style.display = 'none'
            cusID.textContent = req.cus_id;
            cusID.style.display = 'none'
            cusName.textContent = req.last_name + ' ' + req.first_name
            serviceType.className = `service-type-${requestCategory}`
            serviceType.textContent = requestCategory.charAt(0).toUpperCase() + requestCategory.slice(1)
            reqDate.textContent = req.creation_date
            viewBtn.textContent = `👁 View`
            viewBtn.classList.add("action-btn", "action-view")
            actionHolder.classList.add("table-column-action")

            status.className = 'status-approved'
            status.textContent = 'Approved'
            
            actionHolder.append(viewBtn)
            if (approvedCountEl) approvedCountEl.textContent = Number(approvedCountEl.textContent || 0) + 1
            totalCountEl.textContent = Number(totalCountEl.textContent) + 1
            row.append(reqID, cusID, cusName, serviceType, reqDate, status, actionHolder)
            table.appendChild(row)
        }
    })
    .then(() => {
        document.querySelectorAll('.action-view').forEach(btn => {
            btn.addEventListener('click', () => {adminBtnUtils.viewBtnHandler(btn)})
        })
        document.querySelectorAll('.action-remove').forEach(btn => {
            btn.addEventListener('click', () => {adminBtnUtils.removeBtnHandler(btn)})
        })
    })
}

export function loadAllRequests() {
    fetchRequests("all", 'pending')
    .then(totalRequests => {
        for (let req of totalRequests) {
            let row = document.createElement("div")
            row.className = "table-row"
            let reqID = document.createElement("p")
            let cusID = document.createElement("p")
            let cusName = document.createElement("p")
            let serviceType = document.createElement("p")
            let reqDate = document.createElement("p")
            let status = document.createElement("p")
            let actionHolder = document.createElement("div")
            let viewBtn = document.createElement("button")

            reqID.textContent = req.req_id
            reqID.style.display = 'none'
            cusID.textContent = req.cus_id;
            cusID.style.display = 'none'
            cusName.textContent = req.last_name + ' ' + req.first_name
            serviceType.className = `service-type-${req.req_category}`
            serviceType.textContent = req.req_category.charAt(0).toUpperCase() + req.req_category.slice(1)
            reqDate.textContent = req.creation_date
            viewBtn.textContent = `👁 View`
            viewBtn.classList.add("action-btn", "action-view")
            actionHolder.classList.add("table-column-action")

            status.className = `status-pending`
            status.textContent = "Pending"
            let approveBtn = document.createElement('button')
            let rejectBtn = document.createElement('button')
            approveBtn.classList.add('action-btn', 'action-approve')
            approveBtn.textContent = 'Approve'
            rejectBtn.classList.add('action-btn', 'action-reject')
            rejectBtn.textContent = 'Reject'
            actionHolder.append(viewBtn, approveBtn, rejectBtn)
            if (pendingCountEl) pendingCountEl.textContent = Number(pendingCountEl.textContent || 0) + 1
            totalCountEl.textContent = Number(totalCountEl.textContent) + 1
            row.append(reqID, cusID, cusName, serviceType, reqDate, status, actionHolder)
            table.appendChild(row)
        }
    })
    .then(() => {
        document.querySelectorAll('.action-approve').forEach(btn => {
            btn.addEventListener('click', () => { adminBtnUtils.actionBtnHandler(btn) })
        })
        document.querySelectorAll('.action-reject').forEach(btn => {
            btn.addEventListener('click', () => { adminBtnUtils.actionBtnHandler(btn) })
        })
        document.querySelectorAll('.action-view').forEach(btn => {
            btn.addEventListener('click', () => { adminBtnUtils.viewBtnHandler(btn) })
        })
    })
    
    // Load approved requests from api
    fetchRequests("all", 'approved')
    .then(totalRequests => {
        for (let req of totalRequests) {
            let row = document.createElement("div")
            row.className = "table-row"
            let reqID = document.createElement("p")
            let cusID = document.createElement("p")
            let cusName = document.createElement("p")
            let serviceType = document.createElement("p")
            let reqDate = document.createElement("p")
            let status = document.createElement("p")
            let actionHolder = document.createElement("div")
            let viewBtn = document.createElement("button")

            reqID.textContent = req.req_id
            reqID.style.display = 'none'
            cusID.textContent = req.cus_id;
            cusID.style.display = 'none'
            cusName.textContent = req.last_name + ' ' + req.first_name
            serviceType.className = `service-type-${req.req_category}`
            serviceType.textContent = req.req_category.charAt(0).toUpperCase() + req.req_category.slice(1)
            reqDate.textContent = req.creation_date
            viewBtn.textContent = `👁 View`
            viewBtn.classList.add("action-btn", "action-view")
            actionHolder.classList.add("table-column-action")

            status.className = 'status-approved'
            status.textContent = 'Approved'

            actionHolder.append(viewBtn)
            if (approvedCountEl) approvedCountEl.textContent = Number(approvedCountEl.textContent || 0) + 1
            totalCountEl.textContent = Number(totalCountEl.textContent) + 1
            row.append(reqID, cusID, cusName, serviceType, reqDate, status, actionHolder)
            table.appendChild(row)
        }
    })
    .then(() => {
        document.querySelectorAll('.action-view').forEach(btn => {
            btn.addEventListener('click', () => { adminBtnUtils.viewBtnHandler(btn) })
        })
        document.querySelectorAll('.action-remove').forEach(btn => {
            btn.addEventListener('click', () => { adminBtnUtils.removeBtnHandler(btn) })
        })
    })
}