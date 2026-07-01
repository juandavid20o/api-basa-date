from flask import Flask
from flask_cors import CORS
from routes.product_routes import products_db
from routes.auth_routes import auth_db  # <-- 1. Importamos las rutas de auth

app = Flask(__name__) 
CORS(app) 

# Rutas de productos
app.register_blueprint(products_db, url_prefix="/api/products") 

# 2. Rutas de autenticación (quedarán bajo /api/auth/login)
app.register_blueprint(auth_db, url_prefix="/api/auth") 

if __name__ == "__main__": 
    # Mantenemos el fix para Windows y Python 3.14 pero agregamos host='0.0.0.0'
    # para que Flask escuche las peticiones de tu IP de red local
    app.run(host='0.0.0.0', port=5000, debug=True, use_reloader=False)