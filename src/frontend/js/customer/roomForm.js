async function submitBooking() {
    // Get form elements
    const firstName = document.querySelector('#first-name');
    const lastName = document.querySelector('#last-name');
    const ssn = document.querySelector('#ssn');
    const email = document.querySelector('#email');
    const phone = document.querySelector('#phone-number');
    const roomType = document.querySelector('#roomType');
    const startDate = document.querySelector('#start-date');
    const endDate = document.querySelector('#end-date');
    const notes = document.querySelector('#notes');

    // Clear previous error states
    clearErrors();

    let isValid = true;
    let errorMessages = [];

    // Validate First Name
    if (!firstName.value.trim()) {
        showError(firstName, 'First name is required');
        errorMessages.push('First name is required');
        isValid = false;
    } else if (firstName.value.trim().length < 2) {
        showError(firstName, 'First name must be at least 2 characters');
        errorMessages.push('First name must be at least 2 characters');
        isValid = false;
    }

    // Validate Last Name
    if (!lastName.value.trim()) {
        showError(lastName, 'Last name is required');
        errorMessages.push('Last name is required');
        isValid = false;
    } else if (lastName.value.trim().length < 2) {
        showError(lastName, 'Last name must be at least 2 characters');
        errorMessages.push('Last name must be at least 2 characters');
        isValid = false;
    }

    // Validate SSN
    if (!ssn.value.trim()) {
        showError(ssn, 'Social Security Number is required');
        errorMessages.push('Social Security Number is required');
        isValid = false;
    } else if (!isValidSSN(ssn.value)) {
        showError(ssn, 'Please enter a valid SSN');
        errorMessages.push('Please enter a valid SSN');
        isValid = false;
    }

    // Validate Email
    if (!email.value.trim()) {
        showError(email, 'Email is required');
        errorMessages.push('Email is required');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        errorMessages.push('Please enter a valid email address');
        isValid = false;
    }

    // Validate Phone
    if (!phone.value.trim()) {
        showError(phone, 'Phone number is required');
        errorMessages.push('Phone number is required');
        isValid = false;
    } else if (!isValidPhone(phone.value)) {
        showError(phone, 'Please enter a valid phone number');
        errorMessages.push('Please enter a valid phone number');
        isValid = false;
    }

    // Validate Room Type
    if (!roomType.value) {
        showError(roomType, 'Please select a room type');
        errorMessages.push('Please select a room type');
        isValid = false;
    }

    // Validate Start Date
    if (!startDate.value) {
        showError(startDate, 'Start date is required');
        errorMessages.push('Start date is required');
        isValid = false;
    } else if (!isFutureDate(startDate.value)) {
        showError(startDate, 'Start date must be today or in the future');
        errorMessages.push('Start date must be today or in the future');
        isValid = false;
    }

    // Validate End Date
    if (!endDate.value) {
        showError(endDate, 'End date is required');
        errorMessages.push('End date is required');
        isValid = false;
    } else if (!isFutureDate(endDate.value)) {
        showError(endDate, 'End date must be today or in the future');
        errorMessages.push('End date must be today or in the future');
        isValid = false;
    } else if (startDate.value && new Date(endDate.value) <= new Date(startDate.value)) {
        showError(endDate, 'End date must be after start date');
        errorMessages.push('End date must be after start date');
        isValid = false;
    }

    // If all validations pass
    if (isValid) {
        const bookingData = {
            reqCategory: "room",
            firstName: firstName.value.trim(),
            lastName: lastName.value.trim(),
            ssn: ssn.value.trim(),
            email: email.value.trim(),
            phone: phone.value.trim(),
            roomType: roomType.value,
            startDate: startDate.value,
            endDate: endDate.value,
            notes: notes.value
        }

        const resp = await fetch(`${apiURL}`,
            {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json'
                },
                body: JSON.stringify(bookingData),
            }
        );

        if(resp.ok) {
            // Show success message
            showSuccessMessage();
            // Reset form after successful submission
            setTimeout(() => {resetForm();}, 10000);
        }

        else {
            errorMessages.push("Something went wrong while sending the request to the server please try again!")
            showErrorSummary(errorMessages)
            let data = await resp.json()
            console.error(resp.statusText)
            console.error(data)
        }
        
    } else {
        // Show error summary
        showErrorSummary(errorMessages);
    }

    return isValid;
}

document.getElementById('submit-btn').addEventListener('click',submitBooking)