// Set minimum date to today
const dateInput = document.querySelector('input[type="date"]');
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;

function submitBooking() {
    alert('Thank you for your booking request! We will contact you within 24 hours to confirm.');
}

async function submitBooking() {
    // Get form elements
    const fullName = document.querySelector('input[type="text"]');
    const email = document.querySelector('input[type="email"]');
    const phone = document.querySelector('input[type="tel"]');
    const date = document.querySelector('input[type="date"]');
    const time = document.querySelector('input[type="time"]');
    const notes = document.querySelector('textarea');

    // Clear previous error states
    clearErrors();

    let isValid = true;
    let errorMessages = [];

    // Validate Full Name
    if (!fullName.value.trim()) {
        showError(fullName, 'Full name is required');
        errorMessages.push('Full name is required');
        isValid = false;
    } else if (fullName.value.trim().length < 2) {
        showError(fullName, 'Name must be at least 2 characters');
        errorMessages.push('Name must be at least 2 characters');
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

    // Validate Time
    if (!time.value) {
        showError(time, 'Preferred time is required');
        errorMessages.push('Preferred time is required');
        isValid = false;
    }

    // If all validations pass
    if (isValid) {
        const bookingData = {
            fullName: fullName.value.trim(),
            email: email.value.trim(),
            phone: phone.value.trim(),
            date: date.value,
            time: time.value,
            notes: notes.value.trim()
        };

        // Show success message
        showSuccessMessage();

        // Log booking data (replace with actual submission logic)
        console.log('Booking submitted:', bookingData);

        // Reset form after successful submission
        setTimeout(() => {
            resetForm();
        }, 2000);
    } else {
        // Show error summary
        showErrorSummary(errorMessages);
    }

    return isValid;
}

// Helper function to validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Helper function to validate phone format
function isValidPhone(phone) {
    // Remove all non-digit characters for validation
    const digitsOnly = phone.replace(/\D/g, '');
    // Check if it has 10-15 digits
    return digitsOnly.length >= 10 && digitsOnly.length <= 15;
}

// Helper function to check if date is today or future
function isFutureDate(dateString) {
    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
}

// Show error styling and message
function showError(element, message) {
    element.style.borderColor = '#ef4444';
    element.style.backgroundColor = '#fef2f2';

    // Create error message element if it doesn't exist
    if (!element.nextElementSibling || !element.nextElementSibling.classList.contains('error-message')) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#ef4444';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.25rem';
        errorDiv.textContent = message;
        element.parentNode.insertBefore(errorDiv, element.nextSibling);
    }
}

// Clear all error states
function clearErrors() {
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.style.borderColor = '';
        input.style.backgroundColor = '';
    });

    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => msg.remove());

    const errorSummary = document.querySelector('.error-summary');
    if (errorSummary) errorSummary.remove();

    const successMessage = document.querySelector('.success-message');
    if (successMessage) successMessage.remove();
}

// Show error summary at the top
function showErrorSummary(messages) {
    const formCard = document.querySelector('.form-card');
    const existingSummary = document.querySelector('.error-summary');

    if (existingSummary) existingSummary.remove();

    const summaryDiv = document.createElement('div');
    summaryDiv.className = 'error-summary';
    summaryDiv.style.backgroundColor = '#fef2f2';
    summaryDiv.style.border = '1px solid #ef4444';
    summaryDiv.style.borderRadius = '8px';
    summaryDiv.style.padding = '1rem';
    summaryDiv.style.marginBottom = '1.5rem';
    summaryDiv.style.color = '#991b1b';

    summaryDiv.innerHTML = `
        <strong style="display: block; margin-bottom: 0.5rem;">Please fix the following errors:</strong>
        <ul style="margin: 0; padding-left: 1.5rem;">
            ${messages.map(msg => `<li>${msg}</li>`).join('')}
        </ul>
    `;

    formCard.insertBefore(summaryDiv, formCard.firstChild);

    // Scroll to top of form
    formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Show success message
function showSuccessMessage() {
    const formCard = document.querySelector('.form-card');
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.backgroundColor = '#f0fdf4';
    successDiv.style.border = '1px solid #22c55e';
    successDiv.style.borderRadius = '8px';
    successDiv.style.padding = '1rem';
    successDiv.style.marginBottom = '1.5rem';
    successDiv.style.color = '#166534';
    successDiv.style.textAlign = 'center';
    successDiv.innerHTML = `
        <strong>✓ Booking Request Submitted Successfully!</strong>
        <p style="margin: 0.5rem 0 0 0;">We'll contact you within 24 hours to confirm.</p>
    `;

    formCard.insertBefore(successDiv, formCard.firstChild);
    formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Reset form
function resetForm() {
    document.querySelector('input[type="text"]').value = '';
    document.querySelector('input[type="email"]').value = '';
    document.querySelector('input[type="tel"]').value = '';
    document.querySelector('input[type="date"]').value = '';
    document.querySelector('input[type="time"]').value = '';
    document.querySelector('textarea').value = '';

    const successMessage = document.querySelector('.success-message');
    if (successMessage) successMessage.remove();
}

// Optional: Add real-time validation on blur
document.addEventListener('DOMContentLoaded', function () {
    const inputs = document.querySelectorAll('input[required], textarea');

    inputs.forEach(input => {
        input.addEventListener('blur', function () {
            // Clear previous error for this field
            if (this.nextElementSibling && this.nextElementSibling.classList.contains('error-message')) {
                this.nextElementSibling.remove();
                this.style.borderColor = '';
                this.style.backgroundColor = '';
            }
        });
    });
});

document.getElementById("submit-btn").addEventListener('click',submitBooking);
// Add this line with the other element declarations at the top
const roomType = document.querySelector('#roomType');

// Add this validation block after the phone validation and before date validation
// Validate Room Type
if (!roomType.value) {
    showError(roomType, 'Please select a room type');
    errorMessages.push('Please select a room type');
    isValid = false;
}

// Add roomType to the bookingData object
const bookingData = {
    fullName: fullName.value.trim(),
    email: email.value.trim(),
    phone: phone.value.trim(),
    roomType: roomType.value,  // Add this line
    date: date.value,
    time: time.value,
    notes: notes.value.trim()
};

// Add this line in the resetForm function
document.querySelector('#roomType').value = '';