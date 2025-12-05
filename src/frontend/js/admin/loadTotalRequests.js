const table = document.getElementsByClassName("table")[0];
const totalCountEl = document.getElementById("total-req");
const pendingCountEl = document.getElementById("pending-req");
const approvedCountEl = document.getElementById("approved-req");
const rejectedCountEl = document.getElementById("rejected-req");

const totalRequests = `{
  "room": [
    {
      "id": 1,
      "name": "Emma Johnson",
      "type": "room",
      "date": "Nov 15, 2025 09:30",
      "status": "approved"
    },
    {
      "id": 8,
      "name": "James Wilson",
      "type": "room",
      "date": "Nov 18, 2025 11:20",
      "status": "pending"
    },
    {
      "id": 15,
      "name": "Jessica White",
      "type": "room",
      "date": "Nov 25, 2025 12:10",
      "status": "approved"
    }
  ],
  "dining": [
    {
      "id": 2,
      "name": "Michael Chen",
      "type": "dining",
      "date": "Nov 15, 2025 14:20",
      "status": "pending"
    },
    {
      "id": 9,
      "name": "Maria Rodriguez",
      "type": "dining",
      "date": "Nov 19, 2025 19:15",
      "status": "approved"
    }
  ],
  "gym": [
    {
      "id": 4,
      "name": "Robert Garcia",
      "type": "gym",
      "date": "Nov 16, 2025 07:45",
      "status": "rejected"
    },
    {
      "id": 11,
      "name": "Amanda Davis",
      "type": "gym",
      "date": "Nov 21, 2025 06:30",
      "status": "approved"
    }
  ],
  "spa": [
    {
      "id": 3,
      "name": "Sarah Williams",
      "type": "spa",
      "date": "Nov 16, 2025 10:15",
      "status": "approved"
    },
    {
      "id": 10,
      "name": "Thomas Brown",
      "type": "spa",
      "date": "Nov 20, 2025 13:45",
      "status": "rejected"
    }
  ],
  "conference": [
    {
      "id": 5,
      "name": "Lisa Thompson",
      "type": "conference",
      "date": "Nov 17, 2025 08:00",
      "status": "approved"
    },
    {
      "id": 12,
      "name": "Christopher Martin",
      "type": "conference",
      "date": "Nov 22, 2025 10:00",
      "status": "pending"
    }
  ],
  "transport": [
    {
      "id": 6,
      "name": "David Miller",
      "type": "transport",
      "date": "Nov 17, 2025 16:30",
      "status": "pending"
    },
    {
      "id": 13,
      "name": "Michelle Anderson",
      "type": "transport",
      "date": "Nov 23, 2025 15:20",
      "status": "approved"
    }
  ],
  "tourism": [
    {
      "id": 7,
      "name": "Jennifer Lee",
      "type": "tourism",
      "date": "Nov 18, 2025 09:00",
      "status": "approved"
    },
    {
      "id": 14,
      "name": "Daniel Taylor",
      "type": "tourism",
      "date": "Nov 24, 2025 08:45",
      "status": "pending"
    }
  ]
}`;


let requests = JSON.parse(totalRequests)
for (let requestCategory in requests) {
    for (let req of requests[requestCategory]) {
        let row = document.createElement("div")
        row.className = "table-row"
        let reqID = document.createElement("p")
        let reqName = document.createElement("p")
        let serviceType = document.createElement("p")
        let reqDate = document.createElement("p")
        let status = document.createElement("p")
        let actionHolder = document.createElement("div")
        let viewBtn = document.createElement("button")

        // guard against missing id and ensure string conversion
        reqID.textContent = `REQ-${String(req.id || '').padStart(3, '0')}`
        reqName.textContent = req.name
        serviceType.className = `service-type-${req.type}`
        serviceType.textContent = req.type.charAt(0).toUpperCase() + req.type.slice(1)
        reqDate.textContent = req.date
        viewBtn.textContent = `👁 View`
        viewBtn.classList.add("action-btn", "action-view")
        actionHolder.classList.add("table-column-action")

        row.append(reqID, reqName, serviceType, reqDate)

        // Normalize status comparison (data uses lowercase)
        const s = String(req.status || '').toLowerCase();
        if (s === 'pending') {
            status.className = 'status-pending'
            status.textContent = 'Pending'
            let approveBtn = document.createElement('button')
            let rejectBtn = document.createElement('button')
            approveBtn.classList.add('action-btn', 'action-approve')
            approveBtn.textContent = 'Approve'
            rejectBtn.classList.add('action-btn', 'action-reject')
            rejectBtn.textContent = 'Reject'
            actionHolder.append(viewBtn, approveBtn, rejectBtn)
            if (pendingCountEl) pendingCountEl.textContent = Number(pendingCountEl.textContent || 0) + 1
        } else if (s === 'approved') {
            status.className = 'status-approved'
            status.textContent = 'Approved'
            let removeBtn = document.createElement('button')
            removeBtn.classList.add('action-btn', 'action-remove')
            removeBtn.textContent = 'Remove'
            actionHolder.append(viewBtn, removeBtn)
            if (approvedCountEl) approvedCountEl.textContent = Number(approvedCountEl.textContent || 0) + 1
        } else if (s === 'rejected') {
            status.className = 'status-rejected'
            status.textContent = 'Rejected'
            let removeBtn = document.createElement('button')
            removeBtn.classList.add('action-btn', 'action-remove')
            removeBtn.textContent = 'Remove'
            actionHolder.append(viewBtn, removeBtn)
            if (rejectedCountEl) rejectedCountEl.textContent = Number(rejectedCountEl.textContent || 0) + 1
        } else {
            // fallback for unexpected status values
            status.textContent = req.status || 'Unknown'
            actionHolder.append(viewBtn)
        }
        totalCountEl.textContent = Number(totalCountEl.textContent) + 1
        row.append(status, actionHolder)
        table.appendChild(row)
    }
}