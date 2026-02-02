async function submitBooking() {
    // Uses helper functions from diningForm.js (isValidEmail, isValidPhone, isFutureDate,
    // showError, clearErrors, showErrorSummary, showSuccessMessage, resetForm, isValidSSN, apiURL)

    const firstName = document.querySelector('#firstName');
    const lastName = document.querySelector('#lastName');
    const ssn = document.querySelector('#ssn');
    const email = document.querySelector('#email');
    const phone = document.querySelector('#phone');
    const date = document.querySelector('#date');
    const notes = document.querySelector('#notes');

    clearErrors();
    let isValid = true;
    let errorMessages = [];

    if (!firstName || !lastName || !ssn || !email || !phone || !date) {
        errorMessages.push('Form is not loaded correctly.');
        showErrorSummary(errorMessages);
        return false;
    }

    // First / Last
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

    // SSN
    if (!ssn.value.trim()) {
        showError(ssn, 'Social Security Number is required');
        errorMessages.push('Social Security Number is required');
        isValid = false;
    } else if (typeof isValidSSN === 'function' && !isValidSSN(ssn.value)) {
        showError(ssn, 'Please enter a valid SSN (XXX-XX-XXXX)');
        errorMessages.push('Please enter a valid SSN (XXX-XX-XXXX)');
        isValid = false;
    }

    // Email
    if (!email.value.trim()) {
        showError(email, 'Email is required');
        errorMessages.push('Email is required');
        isValid = false;
    } else if (typeof isValidEmail === 'function' && !isValidEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        errorMessages.push('Please enter a valid email address');
        isValid = false;
    }

    // Phone
    if (!phone.value.trim()) {
        showError(phone, 'Phone number is required');
        errorMessages.push('Phone number is required');
        isValid = false;
    } else if (typeof isValidPhone === 'function' && !isValidPhone(phone.value)) {
        showError(phone, 'Please enter a valid phone number');
        errorMessages.push('Please enter a valid phone number');
        isValid = false;
    }

    // Date
    if (!date.value) {
        showError(date, 'Preferred date is required');
        errorMessages.push('Preferred date is required');
        isValid = false;
    } else if (typeof isFutureDate === 'function' && !isFutureDate(date.value)) {
        showError(date, 'Date must be today or in the future');
        errorMessages.push('Date must be today or in the future');
        isValid = false;
    }

    if (!isValid) {
        showErrorSummary(errorMessages);
        return false;
    }

    // Build booking payload
    const bookingData = {
        reqCategory: 'spa',
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        ssn: ssn.value.trim(),
        email: email.value.trim(),
        phone: phone.value.trim(),
        preferredDate: date.value,
        notes: notes ? notes.value.trim() : ''
    };

    try {
        const resp = await fetch(apiURL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingData)
        });

        if (resp.ok) {
            showSuccessMessage();
            setTimeout(() => { resetForm(); }, 10000);
        } else {
            const data = await resp.json().catch(() => null);
            errorMessages.push('Something went wrong while sending the request to the server. Please try again.');
            showErrorSummary(errorMessages);
            console.error(resp.statusText, data);
        }
    } catch (err) {
        errorMessages.push('Network error while sending request.');
        showErrorSummary(errorMessages);
        console.error(err);
    }

    return true;
}

// Attach real-time blur clearing for fields (reuse existing pattern)
document.addEventListener('DOMContentLoaded', function () {
    const inputs = document.querySelectorAll('input[required], textarea');

    inputs.forEach(input => {
        input.addEventListener('blur', function () {
            if (this.nextElementSibling && this.nextElementSibling.classList.contains('error-message')) {
                this.nextElementSibling.remove();
                this.style.borderColor = '';
                this.style.backgroundColor = '';
            }
        });
    });
});

document.getElementById('submit-btn').addEventListener('click',submitBooking)