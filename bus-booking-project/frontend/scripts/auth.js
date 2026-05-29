document.addEventListener('DOMContentLoaded', () => {
    // --- REGISTRATION FORM LOGIC ---
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        // ... (existing registration code, no changes needed)
        registerForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            const messageBox = document.getElementById('message-box');
            const fullname = document.getElementById('fullname').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const userData = { fullname, email, password };

            try {
                const response = await fetch('http://127.0.0.1:5000/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(userData)
                });
                const result = await response.json();
                if (response.ok) {
                    messageBox.textContent = result.message;
                    messageBox.className = 'p-3 bg-green-200 text-green-800 rounded-md text-sm';
                    registerForm.reset();
                } else {
                    messageBox.textContent = result.message;
                    messageBox.className = 'p-3 bg-red-200 text-red-800 rounded-md text-sm';
                }
            } catch (error) {
                messageBox.textContent = 'Could not connect to the server. Please try again later.';
                messageBox.className = 'p-3 bg-red-200 text-red-800 rounded-md text-sm';
            }
        });
    }

    // --- LOGIN FORM LOGIC (UPDATED) ---
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            const messageBox = document.getElementById('message-box');
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const userData = { email, password };

            try {
                const response = await fetch('http://127.0.0.1:5000/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(userData)
                });
                const result = await response.json();

                if (response.ok) {
                    // ** NEW: Save user info to localStorage **
                    localStorage.setItem('currentUser', JSON.stringify(result.user));

                    messageBox.textContent = `Login successful! Redirecting...`;
                    messageBox.className = 'p-3 bg-green-200 text-green-800 rounded-md text-sm';
                    
                    // Redirect to the homepage after a short delay
                    setTimeout(() => {
                        window.location.href = 'index.html'; 
                    }, 1500); // 1.5-second delay

                } else {
                    messageBox.textContent = result.message;
                    messageBox.className = 'p-3 bg-red-200 text-red-800 rounded-md text-sm';
                }
            } catch (error) {
                messageBox.textContent = 'Could not connect to the server. Please try again later.';
                messageBox.className = 'p-3 bg-red-200 text-red-800 rounded-md text-sm';
            }
        });
    }
});
