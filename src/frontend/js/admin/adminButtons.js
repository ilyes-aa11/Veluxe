const approveBtn = document.getElementsByClassName("action-approve")
const rejectBtn = document.getElementsByClassName("action-reject")
const viewBtn = document.getElementsByClassName("action-view")
const removeBtn = document.getElementsByClassName("action-remove")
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
for(let btn of approveBtn) {
    btn.addEventListener('click',() => {actionBtnHandler(btn)})
}
for(let btn of rejectBtn) {
    btn.addEventListener('click',() => {actionBtnHandler(btn)})
}
for(let btn of viewBtn) {
    btn.addEventListener('click', () => {viewBtnHandler(btn)})
}
for(let btn of popUpBtn) {
    btn.addEventListener('click',popUpBtnHandler)
}
for(let btn of removeBtn) {
    btn.addEventListener('click', () => {removeBtnHandler(btn)})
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
        if(response.status == 200) {
            if(data.success == true) {
                let rejectBtn = btn.nextElementSibling
                statusBar.className = "status-approved"
                statusBar.textContent = "Approved"
                actionBar.removeChild(rejectBtn)
                if(approvedCount) approvedCount.textContent = Number(approvedCount.textContent) + 1

                if(pendingCount) pendingCount.textContent = Number(pendingCount.textContent) - 1;
                actionBar.removeChild(btn)
                // adding the Remove button to Action Bar
                // let removeBtn = document.createElement("button")
                // removeBtn.textContent = "Remove"
                // removeBtn.classList.add("action-btn", "action-remove")
                // removeBtn.addEventListener('click', () => {removeBtnHandler(removeBtn)})
                actionBar.appendChild(removeBtn)
            }
            else {
                window.alert(data.message)
            }
        }
        else if(response.status == 400) {
            window.alert("Something went wrong code: 400")
            console.log(data.error)

        }
        else if(response.status == 500) {
            window.alert("Internal server error code: 500")
            console.log(data.error)
            console.log(data.errorMessage)
        }
        else {
            window.alert(`Something went wrong with error code = ${response.status}`)
        }
    }
    else if(btn.classList.contains("action-reject")) {
        let response = await fetch(`${apiURL}?category=${reqCategory}&status=pending&id=${reqID}`,{method: 'DELETE'});
        let data = await response.json();
        if(response.status == 200) {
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
            window.alert(`Something went wrong error code: ${response.status}`)
            console.log(data.error)
            console.log(data.errorMessage)
            return;
        }
    }
}

async function viewBtnHandler(btn) {
    popUp.style.display = "flex";
    popUpShadow.style.display = "block"
    let requestID = btn.parentElement.parentElement.firstElementChild.textContent
    let customerID = btn.parentElement.parentElement.firstElementChild.nextElementSibling.textContent
    let requestStatus = btn.parentElement.previousElementSibling
    let guestName = btn.parentElement.parentElement.firstElementChild.nextElementSibling.nextElementSibling.textContent
    let serviceType = btn.parentElement.parentElement.firstElementChild.nextElementSibling.nextElementSibling.nextElementSibling
    let requestDate = btn.parentElement.previousElementSibling.previousElementSibling.textContent

    // getting customer info
    let response = await fetch(`${apiURL}?category=customer&id=${customerID}`)
    let data = await response.json()
    let customerEmail = data.email 
    let customerPhone = data.phone_number


    document.getElementById('req-id').textContent = requestID

    let reqInfoStatus = document.getElementById('req-info').lastElementChild
    reqInfoStatus.className = requestStatus.className
    reqInfoStatus.textContent = requestStatus.textContent
    
    let reqInfoServiceType = document.getElementById('guest-service').lastElementChild
    reqInfoServiceType.className = serviceType.className
    reqInfoServiceType.textContent = serviceType.textContent

    let cusInfoPhone = document.getElementById('guest-phone').lastElementChild
    cusInfoPhone.textContent = customerPhone
    
    let cusInfoEmail = document.getElementById('guest-email').lastElementChild
    cusInfoEmail.textContent = customerEmail

    document.getElementById('guest-name').lastElementChild.textContent = guestName
    document.getElementById('req-date-time').lastElementChild.textContent = requestDate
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