function getStoredUsers() {
    try {
        const users = JSON.parse(localStorage.getItem('users')) || {};
        if (Object.keys(users).length === 0) {
            users['admin'] = 'starbucks123';
            localStorage.setItem('users', JSON.stringify(users));
        }
        return users;
    } catch (e) {
        console.error("Error parsing users from localStorage:", e);
        return { 'admin': 'starbucks123' };
    }
}

function setStoredUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function signOut() {
    localStorage.removeItem('isLoggedIn');
    alert('You have been signed out.');
    window.location.href = "index.html";
}

function togglePasswordVisibility() {
    const passwordField = document.getElementById("password");
    const showPasswordCheckbox = document.getElementById('showPassword'); 

    if (passwordField && showPasswordCheckbox) {
        if (showPasswordCheckbox.checked) {
            passwordField.type = 'text';
        } else {
            passwordField.type = 'password';
        }
    }
}

function handleLogin() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const users = getStoredUsers();

    console.log("Attempting login with Username:", username);

    if (users[username] && users[username] === password) {
        localStorage.setItem('isLoggedIn', 'true');
        console.log("Login successful! isLoggedIn set to:", localStorage.getItem('isLoggedIn'));
        alert('Login successful! Redirecting to Home.');
        window.location.href = "home.html";
        return false;
    } else {
        alert("Invalid username or password. Please try again.");
        console.log("Login failed: Invalid credentials.");
        return false;
    }
}

function handleSignUp() {
    const username = document.getElementById('signupUsername').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    let users = getStoredUsers();

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return false;
    }

    if (users[username]) {
        alert('Username already exists. Please choose a different one.');
        return false;
    }

    users[username] = password;
    setStoredUsers(users);
    alert('Account created successfully! You can now log in.');
    window.location.href = 'index.html';
    return false;
}

document.addEventListener('DOMContentLoaded', function() {
    const loadingScreen = document.getElementById('loading-screen');
    const currentPage = window.location.pathname.split('/').pop();

    if (loadingScreen) {
        let delayTime = 300;
        if (currentPage === 'index.html' || currentPage === 'signup.html') {
            delayTime = 1500;
        }
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, delayTime);
    }

    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    console.log("Page Loaded:", currentPage);
    console.log("isLoggedIn status:", isLoggedIn);

    const restrictedPages = ['home.html', 'about.html', 'products.html', 'privacy-policy.html']; 

    if (restrictedPages.includes(currentPage) && isLoggedIn !== 'true') {
        console.log("Access denied! Redirecting to index.html from:", currentPage);
        window.location.href = 'index.html';
        return;
    } 
    else if (currentPage === 'index.html' && isLoggedIn === 'true') {
        console.log("Already logged in. Redirecting from", currentPage, "to home.html.");
        window.location.href = 'home.html';
        return;
    }
    else {
        console.log("User is allowed on this page:", currentPage);
    }

    const showPasswordCheckbox = document.getElementById('showPassword');
    if (showPasswordCheckbox) {
        showPasswordCheckbox.addEventListener('change', togglePasswordVisibility);
    }

    const loginForm = document.querySelector('.login-card form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            handleLogin();
        });
    }

    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(event) {
            event.preventDefault();
            handleSignUp();
        });
    }
});
