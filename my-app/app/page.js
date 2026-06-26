'use client';
import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    price: '',
    stock: ''
  });
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje({ texto: 'Guardando...', tipo: 'info' });

    try {
      // Aquí llamamos a la API de Flask que configuraste en el puerto 5000
      // Modifica la línea 22 de tu page.js para que termine con una barra /
const respuesta = await fetch('http://localhost:5000/api/products/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          stock: Number(formData.stock)
        })
      });

      if (respuesta.ok) {
        setMensaje({ texto: '¡Producto guardado con éxito en MongoDB Atlas! 🚀', tipo: 'success' });
        setFormData({ name: '', category: '', description: '', price: '', stock: '' }); // Limpiar campos
      } else {
        setMensaje({ texto: 'Error al guardar el producto', tipo: 'error' });
      }
    } catch (error) {
      console.error(error);
      setMensaje({ texto: 'No se pudo conectar con el Backend (Flask)', tipo: 'error' });
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Entrenamiento: Registrar Producto</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Nombre del Producto</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 p-2 border focus:outline-blue-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Categoría</label>
            <input type="text" name="category" value={formData.category} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 p-2 border focus:outline-blue-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Descripción</label>
            <textarea name="description" value={formData.description} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 p-2 border focus:outline-blue-500" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Precio</label>
              <input type="number" name="price" value={formData.price} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 p-2 border focus:outline-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Stock</label>
              <input type="number" name="stock" value={formData.stock} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 p-2 border focus:outline-blue-500" />
            </div>
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition-colors mt-4">
            Guardar Producto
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