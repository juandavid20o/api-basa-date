'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation'; // <-- 1. Importamos el enrutador de Next.js

export default function Login() {
  const router = useRouter(); // <-- 2. Inicializamos el enrutador
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje({ texto: 'Verificando...', tipo: 'info' });

    try {
      const respuesta = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const resultado = await respuesta.json();

      if (respuesta.ok) {
        setMensaje({ texto: "¡Acceso concedido! Redireccionando... 🚀", tipo: 'success' });
        
        // 3. Esperamos 1.5 segundos para que alcances a ver el mensaje verde y te redirige
        setTimeout(() => {
          router.push('/'); // El '/' significa que te manda a la raíz (tus productos)
        }, 1500);

      } else {
        setMensaje({ texto: resultado.mensaje, tipo: 'error' });
      }
    } catch (error) {
      console.error(error);
      setMensaje({ texto: 'No se pudo conectar con el Backend', tipo: 'error' });
    }
  };

  return (
    <main className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-2 text-center">Iniciar Sesión</h1>
        <p className="text-sm text-gray-500 text-center mb-6">Ingresa tus credenciales de MongoDB Atlas</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Correo Electrónico</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 p-2 border focus:outline-blue-500 text-black" placeholder="tu@correo.com" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Contraseña</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 p-2 border focus:outline-blue-500 text-black" placeholder="******" />
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition-colors mt-4">
            Ingresar
          </button>
        </form>

        {mensaje.texto && (
          <div className={`mt-4 p-3 rounded-md text-center text-sm font-semibold ${
            mensaje.tipo === 'success' ? 'bg-green-100 text-green-800' :
            mensaje.tipo === 'error' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
          }`}>
            {mensaje.texto}
          </div>
        )}
      </div>
    </main>
  );
}