document.addEventListener('DOMContentLoaded', () => {
    // Get references to elements
    const form = document.getElementById('bus-search-form');
    const msgBox = document.getElementById('message-box');
    const menuButton = document.getElementById('menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const swapButton = document.getElementById('swap-button');
    
    const fromInput = document.getElementById('from-location');
    const toInput = document.getElementById('to-location');
    const dateInput = document.getElementById('date-of-journey');

    // Set today's date as minimum date
    const today = new Date().toISOString().split('T')[0];
    if(dateInput) {
        dateInput.setAttribute('min', today);
    }
    
    // Mobile Menu Toggle
    if (menuButton) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Swap Locations
    if (swapButton) {
        swapButton.addEventListener('click', () => {
            const temp = fromInput.value;
            fromInput.value = toInput.value;
            toInput.value = temp;
        });
    }

    // --- UPDATED: Handle Form Submission ---
    if (form) {
        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            
            const from = fromInput.value.trim();
            const to = toInput.value.trim();
            
            if (from && to) {
                // Show a loading message
                showMessage('Searching for buses...', 'blue');

                const searchData = {
                    from_location: from,
                    to_location: to
                };

                try {
                    // Send search data to the backend
                    const response = await fetch('http://127.0.0.1:5000/api/search', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(searchData)
                    });

                    if (!response.ok) {
                        throw new Error('Search request failed');
                    }

                    const results = await response.json();

                    // Save results to localStorage to pass them to the next page
                    // localStorage is temporary browser storage.
                    localStorage.setItem('searchResults', JSON.stringify(results));
                    
                    // Redirect to the tickets page
                    window.location.href = 'tickets.html';

                } catch (error) {
                    console.error('Search error:', error);
                    showMessage('Could not perform search. Please try again.', 'red');
                }

            } else {
                showMessage('Please fill out both From and To locations.', 'red');
            }
        });
    }

    /**
     * Displays a temporary message in the message box.
     */
    function showMessage(message, type) {
        if (!msgBox) return;
        msgBox.classList.remove('hidden', 'bg-blue-900', 'text-blue-200', 'bg-red-900', 'text-red-200');
        
        if (type === 'red') {
            msgBox.classList.add('bg-red-900', 'text-red-200');
        } else { // default to blue
            msgBox.classList.add('bg-blue-900', 'text-blue-200');
        }
        msgBox.textContent = message;
    }
});