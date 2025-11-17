document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = "veluxe@gmail.com"
    const password = "1234"
    const emailValue = document.getElementById('email').value;
    const passwordValue = document.getElementById('password').value;

    if (emailValue == email && passwordValue == password) {
        window.location.href = 'adminDashboard.html';
    }
    else {
        alert('Wrong password or email. Try again!')
    }
});