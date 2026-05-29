BusNow - Full-Stack Bus Booking Web Application
BusNow is a complete, full-stack web application designed to simulate a real-world bus ticket booking platform. It features a sleek, modern user interface with a Cyan and Black theme, a fully functional user authentication system, and a separate, secure portal for administrators to manage bus routes. This project demonstrates the seamless integration of a responsive frontend built with modern web technologies and a robust Python Flask backend connected to an SQLite database.

✨ Features
The application is divided into two main user experiences: the public-facing user portal and the secure admin dashboard.

User & Public Features
Dynamic Search: Search for available buses by "From" and "To" locations on the homepage.

Live Bus Listings: View a list of bus routes fetched in real-time from the backend database.

Client-Side Filtering: Instantly filter the bus list by type (Economy, Luxe, Premium) without reloading the page.

Secure User Registration: A user-friendly form for new users to create an account, with backend validation to prevent duplicate emails.

User Login: A secure login system for returning users.

Responsive Design: A mobile-first design that ensures a great user experience on all devices.

Admin Features
Secure Admin Portal: A separate, secure login page for administrators (/admin.html).

Dynamic Dashboard: A comprehensive dashboard to view all bus routes currently in the database.

Add New Buses: An intuitive form for admins to add new bus routes, including details like operator name, route, price, and type.

Real-Time Updates: Buses added by the admin are immediately available to users searching on the main site.

🛠️ Tech Stack
This project was built using a modern and efficient tech stack:

Frontend:

HTML5

CSS3

Tailwind CSS

JavaScript (ES6+)

Backend:

Python 3

Flask (for the web server and API)

Flask-SQLAlchemy (for database object-relational mapping)

Flask-CORS (for handling cross-origin requests)

bcrypt (for secure password hashing)

Database:

SQLite (for its simplicity and file-based storage)

🚀 Setup and Installation
To run this project locally, please follow these steps:

1. Prerequisites

Ensure you have Python 3.8+ installed on your system.

pip (the Python package installer) must be available.

2. Clone the Repository

git clone <your-repository-url>
cd <project-folder-name>

3. Set Up a Virtual Environment
It's highly recommended to use a virtual environment to keep project dependencies isolated.

# Create the virtual environment
python -m venv venv

# Activate the environment
# On Windows:
.\venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

4. Install Dependencies
Install all the required Python packages from the requirements.txt file.

pip install -r requirements.txt

5. Run the Application
The application is configured to automatically create and set up the busnow.db database file on the first run.

python app.py

The backend server will start and be available at http://127.0.0.1:5000.

6. Access the Frontend
Open the index.html file in your web browser to begin using the application.

📖 Usage Guide
Admin Credentials

Admin Login Page: Open admin.html.

Username: admin

Password: 12345

To see buses on the user-facing pages, you must first log in as an admin and add bus routes via the dashboard. After adding buses, you can go to the homepage, search for the routes you added, and see them appear on the tickets page.pytho