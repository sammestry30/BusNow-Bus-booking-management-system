# Import Python's built-in library for SQLite
import sqlite3

# Connect to the database. If the file doesn't exist, it will be created.
conn = sqlite3.connect('busnow.db')

# Create a "cursor" object. This is used to execute SQL commands.
cursor = conn.cursor()

# Define the SQL command to create the 'users' table.
# id: A unique number for each user (Primary Key).
# fullname: The user's full name (cannot be empty).
# email: The user's email (cannot be empty and must be unique).
# password: The user's hashed password (cannot be empty).
create_table_query = """
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fullname TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL
);
"""

# Execute the command to create the table
cursor.execute(create_table_query)

# "Commit" the changes to the database file
conn.commit()

# Close the connection to the database
conn.close()

print("Database created and 'users' table configured successfully.")