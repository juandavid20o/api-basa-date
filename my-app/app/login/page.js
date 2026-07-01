'use client';
import { useState, useEffect } from 'react'; // <--- Añadimos useEffect
import { useRouter } from 'next/navigation'; 

export default function Login() {
  const router = useRouter(); 
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });

  // --- EL TRUCO DEL HISTORIAL ---
  // Si el usuario ya tiene la cookie, lo mandamos al inventario inmediatamente
  // aunque le dé a la flecha "atrás" del navegador.
  useEffect(() => {
    // 1. Verificación básica
    if (document.cookie.includes('isLoggedIn=true')) {
      router.replace('/');
      return;
    }

    // 2. EL BLOQUEO: Sobrescribimos el estado del historial al cargar
    // Esto hace que la página actual sea "la primera" en el historial de esta pestaña.
    // Si presionan "atrás", no hay a donde ir.
    window.history.pushState(null, '', window.location.href);
    window.onpopstate = function () {
        window.history.pushState(null, '', window.location.href);
    };
  }, [router]);
  // ------------------------------

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setMensaje({ texto: 'Verificando credenciales...', tipo: 'info' });

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "http://10.3.45.113:5000/api/auth/login", true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        setMensaje({ texto: "¡Acceso concedido! Redireccionando...", tipo: 'success' });
        
        // Creamos la cookie de sesión
        document.cookie = "isLoggedIn=true; path=/; max-age=86400";

        // Usamos replace para que no se pueda volver atrás con la flecha
        setTimeout(() => {
          router.replace('/'); 
        }, 1000);
      } else {
        setMensaje({ texto: 'Credenciales incorrectas.', tipo: 'error' });
      }
    };

    xhr.onerror = function () {
      setMensaje({ texto: 'Error de conexión con el servidor.', tipo: 'error' });
    };

    xhr.send(JSON.stringify(formData));
  };

  return (
    // ... (El resto de tu JSX se mantiene igual)
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 w-full max-w-md">
        <h1 className="text-2xl font-bold text-slate-800 mb-2 text-center">Iniciar Sesión</h1>
        <p className="text-sm text-slate-500 text-center mb-8">Gestión de Inventario v1.0</p>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Tus inputs se quedan igual */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Correo Electrónico</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-black" placeholder="admin@empresa.com" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Contraseña</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} required className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-black" placeholder="••••••••" />
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg shadow-blue-100">
            Entrar al Sistema
          </button>
        </form>

        {mensaje.texto && (
          <div className={`mt-6 p-3 rounded-xl text-center text-sm font-bold ${
            mensaje.tipo === 'success' ? 'bg-green-50 text-green-700' :
            mensaje.tipo === 'error' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'
          }`}>
            {mensaje.texto}
          </div>
        )}
      </div>
    </main>
  );
}