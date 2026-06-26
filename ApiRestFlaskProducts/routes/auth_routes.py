from flask import Blueprint, request, jsonify
from database.connection import users_collection  # <-- Importamos la colección de usuarios

auth_db = Blueprint('auth_db', __name__)

@auth_db.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({"status": "error", "mensaje": "Faltan datos requeridos ⚠️"}), 400

    # Buscamos en MongoDB si existe un usuario con ese email exacto
    usuario_encontrado = users_collection.find_one({"email": email})

    # Si el usuario existe, verificamos la contraseña
    if usuario_encontrado:
        # Nota: En producción las claves se encriptan, aquí comparamos texto plano por simplicidad
        if usuario_encontrado.get("password") == password:
            return jsonify({
                "status": "success",
                "mensaje": f"¡Bienvenido de nuevo, {usuario_encontrado.get('name', 'Usuario')}! 🔓",
                "user": {
                    "name": usuario_encontrado.get("name"),
                    "email": usuario_encontrado.get("email")
                }
            }), 200
        else:
            return jsonify({"status": "error", "mensaje": "Contraseña incorrecta ❌"}), 401
    else:
        return jsonify({"status": "error", "mensaje": "El correo electrónico no está registrado ❌"}), 404