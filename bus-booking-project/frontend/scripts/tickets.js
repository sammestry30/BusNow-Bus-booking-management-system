document.addEventListener('DOMContentLoaded', () => {
    const listingsContainer = document.getElementById('bus-listings-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const API_URL = 'http://127.0.0.1:5000/api/buses';
    const BOOKING_API_URL = 'http://127.0.0.1:5000/api/bookings';

    let allBuses = []; 

    /**
     * Renders a list of bus objects into the DOM.
     */
    const renderBuses = (busList) => {
        listingsContainer.innerHTML = '';

        if (busList.length === 0) {
            listingsContainer.innerHTML = '<p class="text-center text-gray-400">No buses found matching your criteria.</p>';
            return;
        }

        busList.forEach(bus => {
            const busCardHTML = `
                <div class="bg-gray-800 p-4 rounded-lg border border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div class="flex-grow">
                        <h3 class="text-xl font-bold text-white">${bus.name}</h3>
                        <p class="text-sm text-gray-400">${bus.from} → ${bus.to}</p>
                        <div class="mt-2 inline-block text-xs font-semibold px-2 py-1 rounded-full"
                            style="background-color: ${bus.type === 'economy' ? '#10B981' : bus.type === 'luxe' ? '#6366F1' : '#EF4444'}; color: white;">
                            ${bus.type.charAt(0).toUpperCase() + bus.type.slice(1)}
                        </div>
                    </div>
                    <div class="text-center sm:text-right">
                        <p class="text-2xl font-extrabold" style="color: var(--brand-cyan);">₹${bus.price}</p>
                        <!-- UPDATED: Added data-bus-id attribute -->
                        <button data-bus-id="${bus.id}" class="book-now-btn mt-2 w-full sm:w-auto font-bold py-2 px-6 rounded-lg transition" style="background-color: var(--brand-cyan); color: #111827;">
                            Book Now
                        </button>
                    </div>
                </div>
            `;
            listingsContainer.innerHTML += busCardHTML;
        });
    };

    /**
     * Loads buses: either from search results or by fetching all.
     */
    const loadBuses = async () => {
        // ... (existing loadBuses logic, no changes needed)
        const searchResults = localStorage.getItem('searchResults');
        if (searchResults) {
            allBuses = JSON.parse(searchResults);
            renderBuses(allBuses);
            localStorage.removeItem('searchResults');
        } else {
            try {
                const response = await fetch(API_URL);
                if (!response.ok) throw new Error('Network response was not ok');
                allBuses = await response.json();
                renderBuses(allBuses);
            } catch (error) {
                console.error('Error fetching all buses:', error);
                listingsContainer.innerHTML = '<p class="text-center text-red-400">Could not load bus data from the server.</p>';
            }
        }
    };
    
    // --- NEW: Event Listener for Booking ---
    listingsContainer.addEventListener('click', async (event) => {
        if (event.target.classList.contains('book-now-btn')) {
            const busId = event.target.getAttribute('data-bus-id');
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));

            // Check if a user is logged in
            if (!currentUser) {
                alert('You must be logged in to book a ticket. Redirecting to login page.');
                window.location.href = 'login.html';
                return;
            }

            const bookingData = {
                user_id: currentUser.id,
                bus_id: busId
            };

            try {
                const response = await fetch(BOOKING_API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(bookingData)
                });

                const result = await response.json();
                if (response.ok) {
                    alert('Booking successful! You can view your bookings under "Manage Booking".');
                } else {
                    alert(`Booking failed: ${result.message}`);
                }
            } catch (error) {
                alert('Could not connect to the server to make a booking.');
            }
        }
    });


    // --- Event Listeners for Filter Buttons ---
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // ... (existing filter logic, no changes needed)
            const filterType = button.getAttribute('data-filter');
            filterButtons.forEach(btn => {
                btn.style.backgroundColor = '#374151'; 
                btn.style.color = '#D1D5DB'; 
            });
            button.style.backgroundColor = 'var(--brand-cyan)';
            button.style.color = '#111827';
            if (filterType === 'all') {
                renderBuses(allBuses);
            } else {
                const filteredBuses = allBuses.filter(bus => bus.type === filterType);
                renderBuses(filteredBuses);
            }
        });
    });

    // --- Initial Load ---
    loadBuses();
});
