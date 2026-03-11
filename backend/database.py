from pymongo import MongoClient

# MongoDB connection
client = MongoClient("mongodb://localhost:27017/")

# Database
db = client["petcare_db"]

# Collections
users_collection = db["users"]
appointments_collection = db["appointments"]