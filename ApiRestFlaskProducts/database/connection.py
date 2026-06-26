import os
from pymongo import MongoClient
from dotenv import load_dotenv

# Cargamos las variables del archivo .env
load_dotenv()

# Obtenemos la URI y el nombre de la base de datos exactamente como los tienes en tu .env
MONGO_URI = os.getenv("MONGO_URI")
DATABASE_NAME = os.getenv("DATABASE_NAME")  # <-- Esto jalará "products_db"

# Conectamos con el clúster de MongoDB Atlas
client = MongoClient(MONGO_URI)

# Apuntamos a la base de datos correcta
db = client[DATABASE_NAME]

# Exponemos las dos colecciones para tus rutas
products_collection = db["products"]
users_collection = db["users"]  # <-- Tu login usará esta