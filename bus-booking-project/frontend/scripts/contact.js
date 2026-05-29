document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const messageBox = document.getElementById('form-message-box');

    if (contactForm) {
        contactForm.addEventListener('submit', async (event) => {
            event.preventDefault(); // Stop the form from reloading the page

            // Get the data from the form fields
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            const formData = { name, email, message };

            try {
                // Send the data to our backend API
                const response = await fetch('http://127.0.0.1:5000/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData),
                });

                const result = await response.json();

                if (response.ok) {
                    // Display success message
                    messageBox.textContent = result.message;
                    messageBox.className = 'p-3 bg-green-200 text-green-800 rounded-md text-sm';
                    contactForm.reset(); // Clear the form fields
                } else {
                    // Display error message from the server
                    messageBox.textContent = result.message;
                    messageBox.className = 'p-3 bg-red-200 text-red-800 rounded-md text-sm';
                }

            } catch (error) {
                // Display network error message
                console.error('Contact form submission error:', error);
                messageBox.textContent = 'Could not connect to the server. Please try again later.';
                messageBox.className = 'p-3 bg-red-200 text-red-800 rounded-md text-sm';
            }
        });
    }
});
