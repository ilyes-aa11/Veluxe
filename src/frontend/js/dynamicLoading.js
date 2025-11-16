const table = document.getElementsByClassName("table")[0];

let roomRequest = `[
    {
        "id": 5,
        "name": "James Wilson",
        "requestDate": "2025-10-30 15:00",
        "status": "Pending"
    },
    {
        "id": 6,
        "name": "Rattouche Ilyes",
        "requestDate": "2025-10-25 14:00",
        "status": "Pending"
    }
]`;


let requests = JSON.parse(roomRequest)
for(req of requests) {
    let row = document.createElement("div")
    row.className = "table-row"
    let reqID = document.createElement("p")
    let reqName = document.createElement("p")
    let serviceType = document.createElement("p")
    let reqDate = document.createElement("p")
    let status = document.createElement("p")
    let actionHolder = document.createElement("div")
    let viewBtn = document.createElement("button")
    
    reqID.textContent = `REQ-${req.id.toString().padStart(3,'0')}` 
    reqName.textContent = req.name 
    serviceType.className = "service-type-room"
    serviceType.textContent = "Room"
    reqDate.textContent = req.requestDate
    viewBtn.textContent = `👁 View`
    viewBtn.classList.add("action-btn","action-view")
    actionHolder.classList.add("table-column-action")

    row.append(reqID,reqName,serviceType,reqDate)


    if(req.status === "Pending") {
        status.className = "status-pending"
        status.textContent = "Pending"
        let approveBtn = document.createElement("button")
        let rejectBtn = document.createElement("button")
        approveBtn.classList.add("action-btn","action-approve")
        approveBtn.textContent = "Approve"
        rejectBtn.classList.add("action-btn","action-reject")
        rejectBtn.textContent = "Reject"
        actionHolder.append(viewBtn,approveBtn,rejectBtn)
    }
    else {
        if(req.status === "Rejected") {
            status.className = "status-approved"
            status.textContent = "Approved"
        }
        else {
            status.className = "status-rejected"
            status.textContent = "Rejected"
        }
        let removeBtn = document.createElement("button")
        removeBtn.classList.add("action-btn", "action-remove")
        removeBtn.textContent = "Remove"
        actionHolder.append(viewBtn,removeBtn)
    }

    row.append(status,actionHolder)
    table.appendChild(row)
}