document.addEventListener('DOMContentLoaded', () => {
    const bookingsContainer = document.getElementById('bookings-container');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    // Check if user is logged in
    if (!currentUser) {
        bookingsContainer.innerHTML = `
            <div class="bg-gray-800 p-6 rounded-lg border border-gray-700 text-center">
                <p class="text-gray-300">You must be logged in to view your bookings.</p>
                <a href="login.html" class="mt-4 inline-block font-bold py-2 px-6 rounded-lg transition" style="background-color: var(--brand-cyan); color: #111827;">
                    Go to Login
                </a>
            </div>
        `;
        return;
    }

    const API_URL = `http://127.0.0.1:5000/api/my-bookings/${currentUser.id}`;

    const fetchMyBookings = async () => {
        try {
            const response = await fetch(API_URL);
            const bookings = await response.json();

            bookingsContainer.innerHTML = ''; // Clear existing content

            if (bookings.length === 0) {
                bookingsContainer.innerHTML = '<p class="text-center text-gray-400">You have not booked any trips yet.</p>';
                return;
            }

            bookings.forEach(booking => {
                const bookingCard = `
                    <div class="bg-gray-800 p-4 rounded-lg border border-gray-700 flex justify-between items-center">
                        <div>
                            <p class="text-lg font-bold text-white">${booking.bus_name}</p>
                            <p class="text-sm text-gray-400">${booking.from} → ${booking.to}</p>
                        </div>
                        <div class="text-right">
                            <p class="font-semibold text-white">₹${booking.price}</p>
                            <p class="text-xs text-gray-500">Booking ID: ${booking.id}</p>
                        </div>
                    </div>
                `;
                bookingsContainer.innerHTML += bookingCard;
            });

        } catch (error) {
            console.error('Error fetching bookings:', error);
            bookingsContainer.innerHTML = '<p class="text-center text-red-400">Could not load your bookings.</p>';
        }
    };

    fetchMyBookings();
});
