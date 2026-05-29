document.addEventListener('DOMContentLoaded', () => {
    const addBusForm = document.getElementById('add-bus-form');
    const busListContainer = document.getElementById('bus-list-container');
    const messageBox = document.getElementById('message-box');
    const enquiriesContainer = document.getElementById('enquiries-container');
    const allBookingsContainer = document.getElementById('all-bookings-container'); // New container

    const API_BUSES_URL = 'http://127.0.0.1:5000/api/buses';
    const API_ENQUIRIES_URL = 'http://127.0.0.1:5000/api/enquiries';
    const API_ALL_BOOKINGS_URL = 'http://127.0.0.1:5000/api/all-bookings'; // New URL

    /**
     * Fetches and displays all buses.
     */
    const fetchAndDisplayBuses = async () => {
        try {
            const response = await fetch(API_BUSES_URL);
            const buses = await response.json();
            busListContainer.innerHTML = ''; 
            if (buses.length === 0) {
                busListContainer.innerHTML = '<p class="text-gray-400">No buses have been added yet.</p>';
                return;
            }
            buses.forEach(bus => {
                const busElement = document.createElement('div');
                busElement.className = 'bg-gray-700 p-4 rounded-lg flex justify-between items-center';
                busElement.innerHTML = `
                    <div><p class="font-bold text-white">${bus.name}</p><p class="text-sm text-gray-400">${bus.from} to ${bus.to}</p></div>
                    <div class="text-right"><p class="font-semibold text-white">₹${bus.price}</p><p class="text-xs text-cyan-400">${bus.type}</p></div>`;
                busListContainer.appendChild(busElement);
            });
        } catch (error) {
            console.error('Error fetching buses:', error);
            busListContainer.innerHTML = '<p class="text-red-400">Could not fetch bus list.</p>';
        }
    };

    /**
     * Fetches and displays all enquiries.
     */
    const fetchAndDisplayEnquiries = async () => {
        try {
            const response = await fetch(API_ENQUIRIES_URL);
            const enquiries = await response.json();
            enquiriesContainer.innerHTML = '';
            if (enquiries.length === 0) {
                enquiriesContainer.innerHTML = '<p class="text-gray-400">No enquiries received yet.</p>';
                return;
            }
            enquiries.forEach(enquiry => {
                const enquiryElement = document.createElement('div');
                enquiryElement.className = 'bg-gray-700 p-4 rounded-lg';
                enquiryElement.innerHTML = `
                    <p class="font-bold text-white">${enquiry.name} <span class="text-sm font-normal text-gray-400">(${enquiry.email})</span></p>
                    <p class="text-gray-300 mt-2">${enquiry.message}</p>`;
                enquiriesContainer.appendChild(enquiryElement);
            });
        } catch (error) {
            console.error('Error fetching enquiries:', error);
            enquiriesContainer.innerHTML = '<p class="text-red-400">Could not fetch enquiries.</p>';
        }
    };

    /**
     * NEW: Fetches and displays all user bookings.
     */
    const fetchAndDisplayAllBookings = async () => {
        try {
            const response = await fetch(API_ALL_BOOKINGS_URL);
            const bookings = await response.json();
            allBookingsContainer.innerHTML = '';
            if (bookings.length === 0) {
                allBookingsContainer.innerHTML = '<p class="text-gray-400">No bookings have been made yet.</p>';
                return;
            }
            bookings.forEach(booking => {
                const bookingElement = document.createElement('div');
                bookingElement.className = 'bg-gray-700 p-4 rounded-lg';
                bookingElement.innerHTML = `
                    <p class="font-bold text-white">${booking.bus_name} <span class="text-sm font-normal text-gray-400">(${booking.from} to ${booking.to})</span></p>
                    <p class="text-gray-300 mt-1">Booked by: <span class="font-semibold text-cyan-400">${booking.user_name}</span></p>
                    <p class="text-xs text-gray-500 mt-2">Booking ID: ${booking.id}</p>`;
                allBookingsContainer.appendChild(bookingElement);
            });
        } catch (error) {
            console.error('Error fetching all bookings:', error);
            allBookingsContainer.innerHTML = '<p class="text-red-400">Could not fetch bookings.</p>';
        }
    };


    /**
     * Handles the submission of the "Add New Bus" form.
     */
    if (addBusForm) {
        addBusForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            const formData = new FormData(addBusForm);
            const busData = Object.fromEntries(formData.entries());

            try {
                const response = await fetch(API_BUSES_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(busData),
                });
                const result = await response.json();
                if (response.ok) {
                    messageBox.textContent = result.message;
                    messageBox.className = 'p-3 bg-green-200 text-green-800 rounded-md text-sm mb-4';
                    addBusForm.reset();
                    fetchAndDisplayBuses(); 
                } else {
                    messageBox.textContent = result.message || 'An unknown error occurred.';
                    messageBox.className = 'p-3 bg-red-200 text-red-800 rounded-md text-sm mb-4';
                }
            } catch (error) {
                console.error('Error adding bus:', error);
                messageBox.textContent = 'Could not connect to the server.';
                messageBox.className = 'p-3 bg-red-200 text-red-800 rounded-md text-sm mb-4';
            }
        });
    }

    // Initial load of all data when the page opens
    fetchAndDisplayBuses();
    fetchAndDisplayEnquiries();
    fetchAndDisplayAllBookings(); // Fetch bookings on page load
});

