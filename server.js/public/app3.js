document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("signup-form").addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("signupEmail").value;
        const password = document.getElementById("signupPassword").value;

        if (localStorage.getItem('userEmail') === email) {
            displayMessage("This email is already registered. Please log in.", "error");
            return; 
        }

        if (!email || !password) {
            displayMessage("Please fill in both fields.", "error");
            return;
        }

        if (!email.includes('@')) {
            document.getElementById('signupEmailError').textContent = "Invalid email address.";
            displayMessage("Please enter a valid email.", "error");
            return;
        } else {
            document.getElementById('signupEmailError').textContent = "";
        }

        if (password.length < 6) {
            document.getElementById('signupPasswordError').textContent = "Password must be at least 6 characters.";
            displayMessage("Password must be at least 6 characters.", "error");
            return;
        } else {
            document.getElementById('signupPasswordError').textContent = "";
        }

        localStorage.setItem('userEmail', email);
        localStorage.setItem('userPassword', password);

        try {
            const response = await fetch('/signup', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            if (response.ok) {
                displayMessage("Account created successfully! Redirecting to login...", "success");

                setTimeout(() => {
                    window.location.href = '/login';
                }, 2000);
            } else {
                displayMessage("Signup failed. Try again.", "error");
            }
        } catch (error) {
            displayMessage("Server error. Please try again later.", "error");
        }

        document.getElementById("signup-form").reset();
    });

    function displayMessage(message, type) {
        const successMessage = document.getElementById("successMessage");
        const errorMessage = document.getElementById("errorMessage");

        if (type === "success") {
            successMessage.textContent = message;
            successMessage.style.display = "block";
            errorMessage.style.display = "none";
        } else {
            errorMessage.textContent = message;
            errorMessage.style.display = "block";
            successMessage.style.display = "none";
        }
    }

    document.getElementById('signupEmail').addEventListener('input', () => {
        const emailError = document.getElementById('signupEmailError');
        const email = document.getElementById('signupEmail').value;
        emailError.style.display = email.includes('@') ? 'none' : 'block';
    });

    document.getElementById('signupPassword').addEventListener('input', () => {
        const passwordError = document.getElementById('signupPasswordError');
        const password = document.getElementById('signupPassword').value;
        passwordError.style.display = password.length >= 6 ? 'none' : 'block';
    });
});
