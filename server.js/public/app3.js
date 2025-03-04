function handleSignup(event) {
    event.preventDefault(); 


    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

  
    if (localStorage.getItem('userEmail') === email) {
        displayMessage("This email is already registered. Please log in.", "error");
        return false; 
    }

    if (!email || !password) {
        displayMessage("Please fill in both fields.", "error");
        return false; 
    }

 
    if (!email.includes('@')) {
        document.getElementById('signupEmailError').textContent = "Invalid email address.";
        displayMessage("Please enter a valid email.", "error");
        return false;
    } else {
        document.getElementById('signupEmailError').textContent = "";
    }


    if (password.length < 6) {
        document.getElementById('signupPasswordError').textContent = "Password must be at least 6 characters.";
        displayMessage("Password must be at least 6 characters.", "error");
        return false;
    } else {
        document.getElementById('signupPasswordError').textContent = "";
    }
    fetch('/signup', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    })
    .then(response => {
        if (response.ok) {
            displayMessage("Account created successfully! Redirecting to login...", "success");
            setTimeout(() => {
                window.location.href = '/login';  
            }, 2000);
        } else {
            return response.text().then(text => { throw new Error(text); });
        }
    })
    
    function displayMessage(message, type) {
        const successMessage = document.getElementById("successMessage");
        const errorMessage = document.getElementById("errorMessage");
    
        if (type === "success") {
            successMessage.textContent = message;
            successMessage.style.display = "block";
            errorMessage.style.display = "none";
        } else if (type === "error") {
            errorMessage.textContent = message;
            errorMessage.style.display = "block";
            successMessage.style.display = "none";
        }
    }

    localStorage.setItem('userEmail', email);
    localStorage.setItem('userPassword', password);

    displayMessage("Account created successfully! Redirecting to login...", "success");


    setTimeout(() => {
        window.location.href = '/login';  
    }, 2000);

    document.getElementById("signupForm").reset();
    
    return false; 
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