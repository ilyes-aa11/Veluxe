const form = document.getElementById('loginForm')

form.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = "veluxehotel@gmail.com"
    const password = "admin1234"
    const emailValue = document.getElementById('email').value;
    const passwordValue = document.getElementById('password').value;

    if (emailValue == email && passwordValue == password) {
        form.submit()
    }
    else {
        alert('Wrong password or email. Try again!')
    }
});