const approveBtn = document.getElementsByClassName("action-approve")
const rejectBtn = document.getElementsByClassName("action-reject")
const viewBtn = document.getElementsByClassName("action-view")
const removeBtn = document.getElementsByClassName("action-remove")
const popUpBtn = document.getElementsByClassName("pop-up-btn")
const logoutBtn = document.getElementById("logout")
const totalCount = document.getElementById("total-req") // exclusive to admin.html
const approvedCount = document.getElementById("approved-req") // exclusive to admin.html
const rejectedCount = document.getElementById("rejected-req") // exclusive to admin.html
const pendingCount = document.getElementById("pending-req") // exclusive to admin.html
const popUp = document.getElementById("pop-up")
const popUpShadow = document.getElementById("body-shadow")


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
    btn.addEventListener('click',() => {popUpBtnHandler(btn)})
}
for(let btn of removeBtn) {
    btn.addEventListener('click', () => {removeBtnHandler(btn)})
}
logoutBtn.addEventListener('click', () => {window.close()})
////////////////////



// CALLBACK FUNCTIONS DEFINITION
function removeBtnHandler(btn) {
    // get status
    let status = btn.parentElement.previousElementSibling
    if(totalCount) totalCount.textContent = Number(totalCount.textContent) - 1;
    if(status.textContent === "Approved") {
        if(approvedCount) approvedCount.textContent = Number(approvedCount.textContent) - 1;
    }
    else {
        if(rejectedCount) rejectedCount.textContent = Number(rejectedCount.textContent) - 1;
    }

    // removing the row
    btn.parentElement.parentElement.remove()
}

function actionBtnHandler(btn) {
    let actionBar = btn.parentElement
    let statusBar = btn.parentElement.previousElementSibling;
    if(btn.classList.contains("action-approve")) {
        let rejectBtn = btn.nextElementSibling
        statusBar.className = "status-approved"
        statusBar.textContent = "Approved"
        actionBar.removeChild(rejectBtn)
        if(approvedCount) approvedCount.textContent = Number(approvedCount.textContent) + 1
    }
    else if(btn.classList.contains("action-reject")) {
        let approveBtn = btn.previousElementSibling
        statusBar.className = "status-rejected"
        statusBar.textContent = "Rejected"
        actionBar.removeChild(approveBtn)
        rejectedCount.textContent = Number(rejectedCount.textContent) + 1
    }
    if(pendingCount) pendingCount.textContent = Number(pendingCount.textContent) - 1;
    actionBar.removeChild(btn)
    // adding the Remove button to Action Bar
    let removeBtn = document.createElement("button")
    removeBtn.textContent = "Remove"
    removeBtn.classList.add("action-btn", "action-remove")
    removeBtn.addEventListener('click', () => {removeBtnHandler(removeBtn)})
    actionBar.appendChild(removeBtn)
}

function viewBtnHandler(btn) {
    popUp.style.display = "flex";
    popUpShadow.style.display = "block"
    let requestID = btn.parentElement.parentElement.firstElementChild.textContent
    let requestStatus = btn.parentElement.previousElementSibling
    let guestName = btn.parentElement.parentElement.firstElementChild.nextElementSibling.textContent
    let serviceType = btn.parentElement.parentElement.firstElementChild.nextElementSibling.nextElementSibling
    let requestDate = btn.parentElement.previousElementSibling.previousElementSibling.textContent

    document.getElementById('req-id').textContent = requestID

    let reqInfoStatus = document.getElementById('req-info').lastElementChild
    reqInfoStatus.className = requestStatus.className
    reqInfoStatus.textContent = requestStatus.textContent
    
    let reqInfoServiceType = document.getElementById('guest-service').lastElementChild
    reqInfoServiceType.className = serviceType.className
    reqInfoServiceType.textContent = serviceType.textContent

    document.getElementById('guest-name').lastElementChild.textContent = guestName
    document.getElementById('req-date-time').lastElementChild.textContent = requestDate
}

function popUpBtnHandler(btn) {
    popUp.style.display = "none"
    popUpShadow.style.display = "none"
}