const popUpBtn = document.getElementsByClassName("pop-up-btn")
const logoutBtn = document.getElementById("logout")
const totalCount = document.getElementById("total-req")
const approvedCount = document.getElementById("approved-req")
const rejectedCount = document.getElementById("rejected-req") 
const pendingCount = document.getElementById("pending-req") 
const popUp = document.getElementById("pop-up")
const popUpShadow = document.getElementById("body-shadow")
const apiURL = "http://localhost:3000/backend/api.php"
const logoutURL = "http://localhost:3000/backend/logout.php"

// REGISTERING ALL THE BUTTON EVENTS
for(let btn of popUpBtn) {
    btn.addEventListener('click',popUpBtnHandler)
}
logoutBtn.addEventListener('click',logoutBtnHandler)
////////////////////



// CALLBACK FUNCTIONS DEFINITION
export const adminBtnUtils = {
    removeBtnHandler,
    actionBtnHandler,
    viewBtnHandler,
    popUpBtnHandler
}

async function removeBtnHandler(btn) {
    btn.parentElement.parentElement.remove()
    totalCount.textContent = Number(totalCount.textContent) - 1
    rejectedCount.textContent = Number(rejectedCount.textContent) - 1
}

async function actionBtnHandler(btn) {
    let actionBar = btn.parentElement
    let statusBar = btn.parentElement.previousElementSibling
    let reqCategory = String(btn.parentElement.previousElementSibling.previousElementSibling.previousElementSibling.textContent).toLowerCase()
    let reqID = btn.parentElement.parentElement.firstElementChild.textContent
    if(btn.classList.contains("action-approve")) {
        let response = await fetch(apiURL,{
            method: 'PUT',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify({
                reqCategory,
                reqID,
                action: 'approve'
            })
        });
        let data = await response.json()
        if(response.ok) {
            if(data.success) {
                let rejectBtn = btn.nextElementSibling
                statusBar.className = "status-approved"
                statusBar.textContent = "Approved"
                actionBar.removeChild(rejectBtn)
                actionBar.removeChild(btn)
                if(approvedCount) approvedCount.textContent = Number(approvedCount.textContent) + 1

                if(pendingCount) pendingCount.textContent = Number(pendingCount.textContent) - 1;
            }
            else {
                alert(`No Available tables/rooms/cars for this request`)
            }
        }
        else {
            window.alert(`Something went wrong while approving the request with error code: ${resp.status}`)
            console.error(data)
        }
    }
    else if(btn.classList.contains("action-reject")) {
        let response = await fetch(apiURL,{
            method: 'PUT',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify({
                reqCategory,
                reqID,
                action: 'reject'
            })
        });
        let data = await response.json();
        if(response.ok) {
            let approveBtn = btn.previousElementSibling
            statusBar.className = "status-rejected"
            statusBar.textContent = "Rejected"
            actionBar.removeChild(approveBtn)
            rejectedCount.textContent = Number(rejectedCount.textContent) + 1

            if(pendingCount) pendingCount.textContent = Number(pendingCount.textContent) - 1;
            actionBar.removeChild(btn)
            // adding the Remove button to Action Bar
            let removeBtn = document.createElement("button")
            removeBtn.textContent = "Remove"
            removeBtn.classList.add("action-btn", "action-remove")
            removeBtn.addEventListener('click', () => {removeBtnHandler(removeBtn)})
            actionBar.appendChild(removeBtn)
        }
        else {
            window.alert(`Something went wrong while rejecting the request with error code: ${response.status}`)
            console.error(data)
        }
    }
}

async function viewBtnHandler(btn) {
    popUp.style.display = "flex";
    popUpShadow.style.display = "block"

    let requestID = btn.parentElement.parentElement.firstElementChild.textContent
    let customerID = btn.parentElement.parentElement.firstElementChild.nextElementSibling.textContent
    let requestStatus = btn.parentElement.previousElementSibling
    let customerName = btn.parentElement.parentElement.firstElementChild.nextElementSibling.nextElementSibling.textContent
    let serviceType = btn.parentElement.parentElement.firstElementChild.nextElementSibling.nextElementSibling.nextElementSibling
    let requestDate = btn.parentElement.previousElementSibling.previousElementSibling.textContent
    
    
    // getting customer info
    let response = await fetch(`${apiURL}?category=customer&id=${customerID}`)
    let data = await response.json()
    let customerEmail = data.email 
    let customerPhone = data.phone_number
    let customerSSN = data.ssn


    popUp.innerHTML = 
    `
    <div style="margin-bottom: 5vh;margin-top: 3vh;">
        <h3 style="font-size: 1.1rem;">Request Details</h3>
        <p style="color: gray;">Detailed information about this service request</p>
    </div>
    <div id="req-info">
        <div>
            <p style="color: gray;">Request ID</p>
            <p id="req-id">${requestID}</p>
        </div>
        <p class="${requestStatus.className}">${requestStatus.textContent}</p>
    </div>
    <div style="margin-bottom: 2vh;">Guest Information</div>
    <div class="pop-up-grid" id="guest-info">
        <div class="info-cell" id="guest-name">
            <p class="info-title">Guest Name</p>
            <p class="info-info">${customerName}</p>
        </div>
        <div class="info-cell" id="guest-phone">
            <p class="info-title">Phone</p>
            <p class="info-info">${customerPhone}</p>
        </div>
        <div class="info-cell" id="guest-email">
            <p class="info-title">Email</p>
            <p class="info-info">${customerEmail}</p>
        </div>
        <div class="info-cell" id="guest-ssn">
            <p class="info-title">Social Security Number</p>
            <p>${customerSSN}</p>
        </div>
    </div>
    `
    if(requestStatus.textContent == "Pending") {
        switch(serviceType.textContent.toLowerCase()) {
            case "conference":
            case "spa":
            case "tourism":
                var preferredDate = btn.parentElement.nextElementSibling.nextElementSibling.textContent
                popUp.innerHTML += 
                `
                <div style="margin-bottom: 2vh;">Request Details</div>
                <div class="pop-up-grid" id="req-details">
                    <div class="info-cell" id="req-date-time">
                        <p class="info-title">Service Type</p>
                        <p class="${serviceType.className}">${serviceType.textContent}</p>
                    </div>
                    <div class="info-cell" id="req-date-time">
                        <p class="info-title">Created At</p>
                        <p class="info-info">${requestDate}</p>
                    </div>
                    <div class="info-cell">
                        <p class="info-title">Preferred Date</p>
                        <p class="info-info">${preferredDate}</p>
                    </div>
                </div>
                `
                break;
            case "dining":
                var preferredDate = btn.parentElement.nextElementSibling.nextElementSibling.textContent
                let tableSize = btn.parentElement.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling.textContent
                popUp.innerHTML += 
                `
                <div style="margin-bottom: 2vh;">Request Details</div>
                <div class="pop-up-grid" id="req-details">
                    <div class="info-cell" id="req-date-time">
                        <p class="info-title">Service Type</p>
                        <p class="${serviceType.className}">${serviceType.textContent}</p>
                    </div>
                    <div class="info-cell" id="req-date-time">
                        <p class="info-title">Created At</p>
                        <p class="info-info">${requestDate}</p>
                    </div>
                    <div class="info-cell">
                        <p class="info-title">Preferred Date</p>
                        <p class="info-info">${preferredDate}</p>
                    </div>
                    <div class="info-cell">
                        <p class="info-title">Table Size</p>
                        <p class="info-info">${tableSize}</p>
                    </div>
                </div>
                `
                break;
            case "transport":
                var preferredDate = btn.parentElement.nextElementSibling.nextElementSibling.textContent
                let carType = btn.parentElement.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling.textContent
                popUp.innerHTML += 
                `
                <div style="margin-bottom: 2vh;">Request Details</div>
                <div class="pop-up-grid" id="req-details">
                    <div class="info-cell" id="req-date-time">
                        <p class="info-title">Service Type</p>
                        <p class="${serviceType.className}">${serviceType.textContent}</p>
                    </div>
                    <div class="info-cell" id="req-date-time">
                        <p class="info-title">Created At</p>
                        <p class="info-info">${requestDate}</p>
                    </div>
                    <div class="info-cell">
                        <p class="info-title">Preferred Date</p>
                        <p class="info-info">${preferredDate}</p>
                    </div>
                    <div class="info-cell">
                        <p class="info-title">Car Type</p>
                        <p class="info-info">${carType}</p>
                    </div>
                </div>
                `
                break;
            case "room":
                var startDate = btn.parentElement.nextElementSibling.nextElementSibling.nextElementSibling.textContent
                var endDate = btn.parentElement.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling.textContent
                let roomType = btn.parentElement.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling.textContent
                popUp.innerHTML += 
                    `
                    <div style="margin-bottom: 2vh;">Request Details</div>
                    <div class="pop-up-grid" id="req-details">
                        <div class="info-cell" id="req-date-time">
                            <p class="info-title">Service Type</p>
                            <p class="${serviceType.className}">${serviceType.textContent}</p>
                        </div>
                        <div class="info-cell" id="req-date-time">
                            <p class="info-title">Created At</p>
                            <p class="info-info">${requestDate}</p>
                        </div>
                        <div class="info-cell">
                            <p class="info-title">Start Date</p>
                            <p class="info-info">${startDate}</p>
                        </div>
                        <div class="info-cell">
                            <p class="info-title">End Date</p>
                            <p class="info-info">${endDate}</p>
                        </div>
                        <div class="info-cell">
                            <p class="info-title">Room Type</p>
                            <p class="info-info">${roomType}</p>
                        </div>
                    </div>
                    `
                    break;
            case "gym":
                var startDate = btn.parentElement.nextElementSibling.nextElementSibling.nextElementSibling.textContent
                var endDate = btn.parentElement.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling.textContent
                popUp.innerHTML += 
                `
                <div style="margin-bottom: 2vh;">Request Details</div>
                <div class="pop-up-grid" id="req-details">
                    <div class="info-cell" id="req-date-time">
                        <p class="info-title">Service Type</p>
                        <p class="${serviceType.className}">${serviceType.textContent}</p>
                    </div>
                    <div class="info-cell" id="req-date-time">
                        <p class="info-title">Created At</p>
                        <p class="info-info">${requestDate}</p>
                    </div>
                    <div class="info-cell">
                        <p class="info-title">Start Date</p>
                        <p class="info-info">${startDate}</p>
                    </div>
                    <div class="info-cell">
                        <p class="info-title">End Date</p>
                        <p class="info-info">${endDate}</p>
                    </div>
                </div>
                `
                break;
        }
        let requestNotes = btn.parentElement.nextElementSibling.textContent
        popUp.innerHTML += 
        `<div id="special-notes">
            <p>${requestNotes}</p>
        </div>`
    }
    else {
        switch(serviceType.textContent.toLowerCase()) {
            case "conference":
            case "dining":
            case "spa":
            case "tourism":
            case "transport":
                let reservationDate = btn.parentElement.nextElementSibling.textContent
                popUp.innerHTML += 
                `
                <div style="margin-bottom: 2vh;">Request Details</div>
                <div class="pop-up-grid" id="req-details">
                    <div class="info-cell" id="req-date-time">
                        <p class="info-title">Service Type</p>
                        <p class="${serviceType.className}">${serviceType.textContent}</p>
                    </div>
                    <div class="info-cell" id="req-date-time">
                        <p class="info-title">Approved At</p>
                        <p class="info-info">${requestDate}</p>
                    </div>
                    <div class="info-cell">
                        <p class="info-title">Reservation Date</p>
                        <p class="info-info">${reservationDate}</p>
                    </div>
                </div>
                `
                break;
            case "room":
            case "gym":
                let startDate = btn.parentElement.nextElementSibling.nextElementSibling.textContent
                let endDate = btn.parentElement.nextElementSibling.nextElementSibling.nextElementSibling.textContent
                popUp.innerHTML += 
                `
                <div style="margin-bottom: 2vh;">Request Details</div>
                <div class="pop-up-grid" id="req-details">
                    <div class="info-cell" id="req-date-time">
                        <p class="info-title">Service Type</p>
                        <p class="${serviceType.className}">${serviceType.textContent}</p>
                    </div>
                    <div class="info-cell" id="req-date-time">
                        <p class="info-title">Approved At</p>
                        <p class="info-info">${requestDate}</p>
                    </div>
                    <div class="info-cell">
                        <p class="info-title">Start Date</p>
                        <p class="info-info">${startDate}</p>
                    </div>
                    <div class="info-cell">
                        <p class="info-title">End Date</p>
                        <p class="info-info">${endDate}</p>
                    </div>
                </div>
                `
                break;
        }
    }
    popUp.innerHTML += 
    `
    <div style="display: flex;justify-content: flex-end;gap: 5px;">
        <button class="pop-up-btn" id="pop-up-close">Close</button>
    </div>
    `
    

    document.getElementById('pop-up-close').onclick = popUpBtnHandler
}

function popUpBtnHandler() {
    popUp.style.display = "none"
    popUpShadow.style.display = "none"
}

async function logoutBtnHandler() {
    fetch(logoutURL,{method: 'GET'})
    .then(res => {
        if(res.ok && res.redirected) {
            window.location.href = res.url
        }
    })
    .catch(err => {
        console.error(err)
    })
}