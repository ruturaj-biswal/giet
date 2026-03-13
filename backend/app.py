from flask import Flask, request, jsonify
from flask_cors import CORS
from database import users_collection, appointments_collection
import bcrypt

from flask_mail import Mail, Message

# SOCKET.IO
from flask_socketio import SocketIO, send

# ---------------- APP ----------------

app = Flask(__name__)
CORS(app)

socketio = SocketIO(app, cors_allowed_origins="*")

# ---------------- EMAIL CONFIG ----------------

app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = 'munabiswal955@gmail.com'
app.config['MAIL_PASSWORD'] = 'fnazvueuxkyquliw'

mail = Mail(app)

# =====================================================
#                AUTH SYSTEM
# =====================================================

@app.route("/signup", methods=["POST"])
def signup():

    data = request.json

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not name or not email or not password:
        return jsonify({"message": "All fields required"}), 400

    existing_user = users_collection.find_one({"email": email})

    if existing_user:
        return jsonify({"message": "User already exists"}), 400

    hashed_password = bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt())

    user = {
        "name": name,
        "email": email,
        "password": hashed_password
    }

    users_collection.insert_one(user)

    return jsonify({"message": "Signup successful"})


# =====================================================
#                LOGIN
# =====================================================

@app.route("/login", methods=["POST"])
def login():

    data = request.json

    email = data.get("email")
    password = data.get("password")

    user = users_collection.find_one({"email": email})

    if user and bcrypt.checkpw(password.encode("utf-8"), user["password"]):

        return jsonify({
            "message": "Login successful",
            "name": user["name"],
            "email": user["email"]
        })

    return jsonify({"message": "Invalid email or password"}), 401


# =====================================================
#           BOOK APPOINTMENT + EMAIL
# =====================================================

@app.route("/book-appointment", methods=["POST"])
def book_appointment():

    data = request.json

    pet = data.get("pet")
    doctor = data.get("doctor")
    date = data.get("date")
    time = data.get("time")
    email = data.get("email")

    appointment = {
        "pet": pet,
        "doctor": doctor,
        "date": date,
        "time": time,
        "email": email,
        "status": "Booked"
    }

    appointments_collection.insert_one(appointment)

    # SEND EMAIL
    msg = Message(
        subject="PetCare Appointment Confirmation 🐾",
        sender=app.config['MAIL_USERNAME'],
        recipients=[email]
    )

    msg.body = f"""
Hello,

Your appointment has been successfully booked.

Pet Name: {pet}
Doctor: {doctor}
Date: {date}
Time: {time}

Thank you for using PetCare 🐾
"""

    mail.send(msg)

    return jsonify({"message": "Appointment booked and email sent!"})


# =====================================================
#             PUBLIC CHAT (SOCKET.IO)
# =====================================================

@socketio.on("message")
def handle_message(data):

    print("Message received:", data)

    # broadcast to all users
    send(data, broadcast=True)


# =====================================================
#                SERVER START
# =====================================================

if __name__ == "__main__":
    socketio.run(app, host="0.0.0.0", port=5000, debug=True)