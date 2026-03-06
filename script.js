document.addEventListener('DOMContentLoaded', () => {
    // Select forms
    const signupForm = document.getElementById('signupForm');
    const loginForm = document.getElementById('loginForm');

    // --- SIGNUP LOGIC ---
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const confirmPass = document.getElementById('confirmPassword').value;

            let isValid = true;

            // Name Validation (min 3 chars)
            if (name.length < 3) {
                document.getElementById('nameError').style.display = 'block';
                isValid = false;
            } else {
                document.getElementById('nameError').style.display = 'none';
            }

            // Email Validation (basic regex)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                document.getElementById('emailError').style.display = 'block';
                isValid = false;
            } else {
                document.getElementById('emailError').style.display = 'none';
            }

            // Password Validation (min 6 chars)
            if (password.length < 6) {
                document.getElementById('passError').style.display = 'block';
                isValid = false;
            } else {
                document.getElementById('passError').style.display = 'none';
            }

            // Confirm Password Match
            if (password !== confirmPass) {
                document.getElementById('confirmError').style.display = 'block';
                isValid = false;
            } else {
                document.getElementById('confirmError').style.display = 'none';
            }

            if (isValid) {
                // Store user object in LocalStorage
                const userData = { name, email, password };
                localStorage.setItem('user', JSON.stringify(userData));
                
                alert('Signup successful! Redirecting to login...');
                window.location.href = 'login.html';
            }
        });
    }

    // --- LOGIN LOGIC ---
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const emailInput = document.getElementById('loginEmail').value.trim();
            const passInput = document.getElementById('loginPassword').value;
            const statusMsg = document.getElementById('loginStatus');

            // Retrieve data from LocalStorage
            const storedUser = JSON.parse(localStorage.getItem('user'));

            if (storedUser && storedUser.email === emailInput && storedUser.password === passInput) {
                statusMsg.textContent = "Login Successful!";
                statusMsg.style.color = "green";
                alert(`Welcome back, ${storedUser.name}!`);
            } else {
                statusMsg.textContent = "Invalid email or password.";
                statusMsg.style.color = "red";
            }
        });
    }
});