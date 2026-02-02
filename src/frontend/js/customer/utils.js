const apiURL = "http://localhost:3000/backend/api.php";

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(String(email).trim());
}

function isValidPhone(phone) {
    const digitsOnly = String(phone).replace(/\D/g, '');
    return digitsOnly.length >= 10 && digitsOnly.length <= 15;
}

function isValidSSN(value) {
    const ssnRegex = /^\d{3,}$/;
    return ssnRegex.test(String(value).trim());
}

function isFutureDate(dateString) {
    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
}

function findFormContainer() {
    return document.querySelector('.booking-form') || document.querySelector('.form-card') || document.querySelector('form');
}

function showError(element, message) {
    if (!element) return;
    element.style.borderColor = '#ef4444';
    element.style.backgroundColor = '#fef2f2';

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

function clearErrors() {
    const inputs = document.querySelectorAll('input, textarea, select');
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

function showErrorSummary(messages) {
    const formCard = findFormContainer();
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

    if (formCard) formCard.insertBefore(summaryDiv, formCard.firstChild);
    if (formCard) formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showSuccessMessage(text) {
    const formCard = findFormContainer();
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
        <strong>✓ ${text || 'Booking Submitted Successfully!'}</strong>
        <p style="margin: 0.5rem 0 0 0;">We'll contact you within 24 hours to confirm.</p>
    `;

    if (formCard) formCard.insertBefore(successDiv, formCard.firstChild);
    if (formCard) formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetForm() {
    const formCard = findFormContainer();
    if (!formCard) return;
    const form = formCard.querySelector('form') || formCard;
    try {
        if (form.reset) form.reset();
        else {
            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach(i => { if ('value' in i) i.value = ''; });
        }
    } catch (e) {}

    const successMessage = document.querySelector('.success-message');
    if (successMessage) successMessage.remove();
}

// Set all date inputs min to today and attach blur-clearing
document.addEventListener('DOMContentLoaded', function () {
    const today = new Date().toISOString().split('T')[0];
    document.querySelectorAll('input[type="date"]').forEach(d => d.min = today);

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
