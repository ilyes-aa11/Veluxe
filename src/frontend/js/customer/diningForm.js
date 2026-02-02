async function submitBooking() {
    // Get form elements
    const firstName = document.querySelector('#firstName');
    const lastName = document.querySelector('#lastName');
    const ssn = document.querySelector('#ssn');
    const email = document.querySelector('#email');
    const phone = document.querySelector('#phone');
    const numGuests = document.querySelector('#numGuests');
    const date = document.querySelector('#date');
    const notes = document.querySelector('#notes');
    
    // Clear previous error states
    clearErrors();
    
    let isValid = true;
    let errorMessages = [];
    
    // Validate First and Last Name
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

    // Validate SSN (format: 123-45-6789)
    if (!ssn.value.trim()) {
        showError(ssn, 'Social Security Number is required');
        errorMessages.push('Social Security Number is required');
        isValid = false;
    } else if (!isValidSSN(ssn.value)) {
        showError(ssn, 'Please enter a valid SSN (XXX-XX-XXXX)');
        errorMessages.push('Please enter a valid SSN (XXX-XX-XXXX)');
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
    
    // Validate Number of Guests
    if (!numGuests.value) {
        showError(numGuests, 'Please select number of guests');
        errorMessages.push('Number of guests is required');
        isValid = false;
    }
    
    // Validate Date
    if (!date.value) {
        showError(date, 'Preferred date is required');
        errorMessages.push('Preferred date is required');
        isValid = false;
    } else if (!isFutureDate(date.value)) {
        showError(date, 'Date must be today or in the future');
        errorMessages.push('Date must be today or in the future');
        isValid = false;
    }
    
    // No time input in this form; skip time validation
    
    // If all validations pass
    if (isValid) {
        const bookingData = {
            reqCategory: "dining",
            firstName: firstName.value.trim(),
            lastName: lastName.value.trim(),
            ssn: ssn.value.trim(),
            email: email.value.trim(),
            phone: phone.value.trim(),
            guestNumber: numGuests.value,
            preferredDate: date.value,
            notes: notes.value
        }
        
        const resp = await fetch(`${apiURL}`,{
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(bookingData)
        })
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



// Set minimum date to today when page loads
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.querySelector('#date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
});

document.getElementById('submit-btn').addEventListener('click',submitBooking)