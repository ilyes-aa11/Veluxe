async function submitBooking() {
    const firstName = document.querySelector('#firstName');
    const lastName = document.querySelector('#lastName');
    const ssn = document.querySelector('#ssn');
    const email = document.querySelector('#email');
    const phone = document.querySelector('#phone');
    const startDate = document.querySelector('#startDate');
    const endDate = document.querySelector('#endDate');
    const notes = document.querySelector('#notes');

    clearErrors();
    let isValid = true;
    const errorMessages = [];

    if (!firstName.value.trim()) {
        showError(firstName, 'First name is required');
        errorMessages.push('First name is required');
        isValid = false;
    } else if (firstName.value.trim().length < 2) {
        showError(firstName, 'First name must be at least 2 characters');
        errorMessages.push('First name must be at least 2 characters');
        isValid = false;
    }

    if (!lastName.value.trim()) {
        showError(lastName, 'Last name is required');
        errorMessages.push('Last name is required');
        isValid = false;
    } else if (lastName.value.trim().length < 2) {
        showError(lastName, 'Last name must be at least 2 characters');
        errorMessages.push('Last name must be at least 2 characters');
        isValid = false;
    }

    if (!ssn.value.trim()) {
        showError(ssn, 'Social Security Number is required');
        errorMessages.push('Social Security Number is required');
        isValid = false;
    } else if (!isValidSSN(ssn.value)) {
        showError(ssn, 'Please enter a valid SSN');
        errorMessages.push('Please enter a valid SSN');
        isValid = false;
    }

    if (!email.value.trim()) {
        showError(email, 'Email is required');
        errorMessages.push('Email is required');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        errorMessages.push('Please enter a valid email address');
        isValid = false;
    }

    if (!phone.value.trim()) {
        showError(phone, 'Phone number is required');
        errorMessages.push('Phone number is required');
        isValid = false;
    } else if (!isValidPhone(phone.value)) {
        showError(phone, 'Please enter a valid phone number');
        errorMessages.push('Please enter a valid phone number');
        isValid = false;
    }

    if (!startDate.value) {
        showError(startDate, 'Start date is required');
        errorMessages.push('Start date is required');
        isValid = false;
    } else if (!isFutureDate(startDate.value)) {
        showError(startDate, 'Start date must be today or in the future');
        errorMessages.push('Start date must be today or in the future');
        isValid = false;
    }

    if (!endDate.value) {
        showError(endDate, 'End date is required');
        errorMessages.push('End date is required');
        isValid = false;
    } else if (!isFutureDate(endDate.value)) {
        showError(endDate, 'End date must be today or in the future');
        errorMessages.push('End date must be today or in the future');
        isValid = false;
    } else if (new Date(endDate.value) <= new Date(startDate.value)) {
        showError(endDate, 'End date must be after start date');
        errorMessages.push('End date must be after start date');
        isValid = false;
    }

    if (!isValid) {
        showErrorSummary(errorMessages);
        return false;
    }

    const bookingData = {
        reqCategory: 'gym',
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        ssn: ssn.value.trim(),
        email: email.value.trim(),
        phone: phone.value.trim(),
        startDate: startDate.value,
        endDate: endDate.value,
        notes: notes.value
    };

    try {
        const resp = await fetch(apiURL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingData)
        });

        if (resp.ok) {
            showSuccessMessage('Gym Session Booking Submitted Successfully!');
            setTimeout(() => resetForm(), 10000);
            return true;
        } else {
            const data = await resp.json().catch(() => null);
            showErrorSummary(['Server error while sending request']);
            console.error(resp.statusText, data);
            return false;
        }
    } catch (err) {
        showErrorSummary(['Network error while sending request']);
        console.error(err);
        return false;
    }
}

document.getElementById('submit-btn').addEventListener('click',submitBooking)