document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('admin-login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorBox = document.getElementById('error-box');

    loginForm.addEventListener('submit', (event) => {
        // Prevent the form from actually submitting to a server
        event.preventDefault();

        // Get the entered values, trimming any whitespace
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        // Check against our hardcoded credentials
        if (username === 'admin' && password === '12345') {
            // On success, redirect to the dashboard
            window.location.href = 'dashboard.html';
        } else {
            // On failure, show an error message
            errorBox.textContent = 'Invalid username or password. Please try again.';
            errorBox.classList.remove('hidden');
        }
    });
});