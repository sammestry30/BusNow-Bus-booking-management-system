from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import bcrypt

app = Flask(__name__)
CORS(app) 

# --- DATABASE CONFIGURATION ---
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///busnow.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)
# -----------------------------

# --- DATABASE MODELS ---
class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    fullname = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)

class Bus(db.Model):
    __tablename__ = 'buses'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    from_location = db.Column(db.String(100), nullable=False)
    to_location = db.Column(db.String(100), nullable=False)
    price = db.Column(db.Integer, nullable=False)
    bus_type = db.Column(db.String(50), nullable=False)

    def to_dict(self):
        return { 'id': self.id, 'name': self.name, 'from': self.from_location, 'to': self.to_location, 'price': self.price, 'type': self.bus_type }

class Enquiry(db.Model):
    __tablename__ = 'enquiries'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    message = db.Column(db.Text, nullable=False)
    
    def to_dict(self):
        return { 'id': self.id, 'name': self.name, 'email': self.email, 'message': self.message }

class Booking(db.Model):
    __tablename__ = 'bookings'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    bus_id = db.Column(db.Integer, db.ForeignKey('buses.id'), nullable=False)
    
    user = db.relationship('User')
    bus = db.relationship('Bus')

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'user_name': self.user.fullname,
            'bus_id': self.bus_id,
            'bus_name': self.bus.name,
            'from': self.bus.from_location,
            'to': self.bus.to_location,
            'price': self.bus.price
        }
# -----------------------------

# --- ROUTES ---
@app.route('/')
def home():
    return "BusNow backend is running."

@app.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    fullname, email, password = data.get('fullname'), data.get('email'), data.get('password')
    if not all([fullname, email, password]): return jsonify({'message': 'Missing required fields.'}), 400
    if User.query.filter_by(email=email).first(): return jsonify({'message': 'Email address already registered.'}), 409
    hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
    new_user = User(fullname=fullname, email=email, password=hashed_password.decode('utf-8'))
    db.session.add(new_user)
    db.session.commit()
    return jsonify({'message': 'User registered successfully!'}), 201

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email, password = data.get('email'), data.get('password')
    if not all([email, password]): return jsonify({'message': 'Missing required fields.'}), 400
    user = User.query.filter_by(email=email).first()
    if not user or not bcrypt.checkpw(password.encode('utf-8'), user.password.encode('utf-8')):
        return jsonify({'message': 'Invalid email or password.'}), 401
    return jsonify({'message': 'Login successful!', 'user': {'id': user.id, 'fullname': user.fullname}}), 200

@app.route('/api/buses', methods=['POST'])
def add_bus():
    data = request.get_json()
    new_bus = Bus(name=data.get('name'), from_location=data.get('from_location'), to_location=data.get('to_location'), price=data.get('price'), bus_type=data.get('bus_type'))
    db.session.add(new_bus)
    db.session.commit()
    return jsonify({'message': 'Bus added successfully!'}), 201

@app.route('/api/buses', methods=['GET'])
def get_buses():
    buses = Bus.query.all()
    return jsonify([bus.to_dict() for bus in buses]), 200

@app.route('/api/search', methods=['POST'])
def search_buses():
    data = request.get_json()
    from_location, to_location = data.get('from_location'), data.get('to_location')
    if not from_location or not to_location:
        return jsonify({'message': 'From and To locations are required.'}), 400
    search_results = Bus.query.filter(Bus.from_location.ilike(f'%{from_location}%'), Bus.to_location.ilike(f'%{to_location}%')).all()
    return jsonify([bus.to_dict() for bus in search_results]), 200

@app.route('/api/contact', methods=['POST'])
def handle_contact():
    data = request.get_json()
    name, email, message = data.get('name'), data.get('email'), data.get('message')
    if not all([name, email, message]):
        return jsonify({'message': 'All fields are required.'}), 400
    new_enquiry = Enquiry(name=name, email=email, message=message)
    db.session.add(new_enquiry)
    db.session.commit()
    return jsonify({'message': 'Your message has been sent successfully!'}), 201

@app.route('/api/enquiries', methods=['GET'])
def get_enquiries():
    enquiries = Enquiry.query.all()
    return jsonify([enquiry.to_dict() for enquiry in enquiries]), 200

@app.route('/api/bookings', methods=['POST'])
def create_booking():
    data = request.get_json()
    user_id, bus_id = data.get('user_id'), data.get('bus_id')
    if not user_id or not bus_id:
        return jsonify({'message': 'User ID and Bus ID are required.'}), 400
    new_booking = Booking(user_id=user_id, bus_id=bus_id)
    db.session.add(new_booking)
    db.session.commit()
    return jsonify({'message': 'Booking successful!'}), 201

@app.route('/api/my-bookings/<int:user_id>', methods=['GET'])
def get_my_bookings(user_id):
    bookings = Booking.query.filter_by(user_id=user_id).all()
    if not bookings:
        return jsonify([]), 200
    return jsonify([booking.to_dict() for booking in bookings]), 200

@app.route('/api/all-bookings', methods=['GET'])
def get_all_bookings():
    bookings = Booking.query.order_by(Booking.id.desc()).all()
    return jsonify([booking.to_dict() for booking in bookings]), 200
# -----------------------------

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)
