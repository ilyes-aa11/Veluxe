const table = document.getElementsByClassName("table")[0];

const totalRequests = `{
  "room": [
    {
      "id": 1,
      "name": "Emma Johnson",
      "type": "room",
      "request datetime": "2024-01-15T09:30:00Z",
      "status": "approved"
    },
    {
      "id": 8,
      "name": "James Wilson",
      "type": "room",
      "request datetime": "2024-01-18T11:20:00Z",
      "status": "pending"
    },
    {
      "id": 15,
      "name": "Jessica White",
      "type": "room",
      "request datetime": "2024-01-25T12:10:00Z",
      "status": "approved"
    }
  ],
  "dining": [
    {
      "id": 2,
      "name": "Michael Chen",
      "type": "dining",
      "request datetime": "2024-01-15T14:20:00Z",
      "status": "pending"
    },
    {
      "id": 9,
      "name": "Maria Rodriguez",
      "type": "dining",
      "request datetime": "2024-01-19T19:15:00Z",
      "status": "approved"
    }
  ],
  "gym": [
    {
      "id": 4,
      "name": "Robert Garcia",
      "type": "gym",
      "request datetime": "2024-01-16T07:45:00Z",
      "status": "rejected"
    },
    {
      "id": 11,
      "name": "Amanda Davis",
      "type": "gym",
      "request datetime": "2024-01-21T06:30:00Z",
      "status": "approved"
    }
  ],
  "spa": [
    {
      "id": 3,
      "name": "Sarah Williams",
      "type": "spa",
      "request datetime": "2024-01-16T10:15:00Z",
      "status": "approved"
    },
    {
      "id": 10,
      "name": "Thomas Brown",
      "type": "spa",
      "request datetime": "2024-01-20T13:45:00Z",
      "status": "rejected"
    }
  ],
  "conference": [
    {
      "id": 5,
      "name": "Lisa Thompson",
      "type": "conference",
      "request datetime": "2024-01-17T08:00:00Z",
      "status": "approved"
    },
    {
      "id": 12,
      "name": "Christopher Martin",
      "type": "conference",
      "request datetime": "2024-01-22T10:00:00Z",
      "status": "pending"
    }
  ],
  "transport": [
    {
      "id": 6,
      "name": "David Miller",
      "type": "transport",
      "request datetime": "2024-01-17T16:30:00Z",
      "status": "pending"
    },
    {
      "id": 13,
      "name": "Michelle Anderson",
      "type": "transport",
      "request datetime": "2024-01-23T15:20:00Z",
      "status": "approved"
    }
  ],
  "tourisme": [
    {
      "id": 7,
      "name": "Jennifer Lee",
      "type": "tourisme",
      "request datetime": "2024-01-18T09:00:00Z",
      "status": "approved"
    },
    {
      "id": 14,
      "name": "Daniel Taylor",
      "type": "tourisme",
      "request datetime": "2024-01-24T08:45:00Z",
      "status": "pending"
    }
  ]
}`;


let requests = JSON.parse(totalRequests)
// for(req of requests) {
//     let row = document.createElement("div")
//     row.className = "table-row"
//     let reqID = document.createElement("p")
//     let reqName = document.createElement("p")
//     let serviceType = document.createElement("p")
//     let reqDate = document.createElement("p")
//     let status = document.createElement("p")
//     let actionHolder = document.createElement("div")
//     let viewBtn = document.createElement("button")
    
//     reqID.textContent = `REQ-${req.id.toString().padStart(3,'0')}` 
//     reqName.textContent = req.name 
//     serviceType.className = "service-type-room"
//     serviceType.textContent = "Room"
//     reqDate.textContent = req.requestDate
//     viewBtn.textContent = `👁 View`
//     viewBtn.classList.add("action-btn","action-view")
//     actionHolder.classList.add("table-column-action")

//     row.append(reqID,reqName,serviceType,reqDate)


//     if(req.status === "Pending") {
//         status.className = "status-pending"
//         status.textContent = "Pending"
//         let approveBtn = document.createElement("button")
//         let rejectBtn = document.createElement("button")
//         approveBtn.classList.add("action-btn","action-approve")
//         approveBtn.textContent = "Approve"
//         rejectBtn.classList.add("action-btn","action-reject")
//         rejectBtn.textContent = "Reject"
//         actionHolder.append(viewBtn,approveBtn,rejectBtn)
//     }
//     else {
//         if(req.status === "Rejected") {
//             status.className = "status-approved"
//             status.textContent = "Approved"
//         }
//         else {
//             status.className = "status-rejected"
//             status.textContent = "Rejected"
//         }
//         let removeBtn = document.createElement("button")
//         removeBtn.classList.add("action-btn", "action-remove")
//         removeBtn.textContent = "Remove"
//         actionHolder.append(viewBtn,removeBtn)
//     }

//     row.append(status,actionHolder)
//     table.appendChild(row)
// }