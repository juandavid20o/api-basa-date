'use client';
import { useState, useEffect } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({ name: '', category: '', description: '', price: '', stock: '' });
  const [productos, setProductos] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const fetchProductos = async () => {
    try {
      const res = await fetch('http://10.3.45.113:5000/api/products/');
      const data = await res.json();
      setProductos(data);
    } catch (err) { console.error("Error cargando:", err); }
  };

  useEffect(() => { fetchProductos(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingId ? `http://10.3.45.113:5000/api/products/${editingId}` : 'http://10.3.45.113:5000/api/products/';
    const method = editingId ? 'PUT' : 'POST';

    await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formData, price: Number(formData.price), stock: Number(formData.stock) })
    });

    setFormData({ name: '', category: '', description: '', price: '', stock: '' });
    setEditingId(null);
    fetchProductos();
  };

  const deleteProduct = async (id) => {
    if(confirm('¿Seguro que deseas eliminar este producto?')) {
        await fetch(`http://10.3.45.113:5000/api/products/${id}`, { method: 'DELETE' });
        fetchProductos();
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-extrabold text-slate-800">Panel de Inventario</h1>
            <button 
    onClick={() => {
        // 1. Eliminamos la cookie 'isLoggedIn' configurando su fecha de expiración al pasado
        document.cookie = "isLoggedIn=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        
        // 2. Redirigimos al usuario al login
        window.location.href = '/login'; 
    }}
    className="text-sm text-red-500 font-bold hover:underline transition-all"
>
    Cerrar Sesión
</button>
        </header>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* FORMULARIO */}
          <div className="lg:col-span-1 h-fit">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-bold mb-4 text-slate-700">{editingId ? 'Editar Producto' : 'Nuevo Producto'}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-black" placeholder="Nombre" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                <input className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-black" placeholder="Categoría" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} required />
                <textarea className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-black" placeholder="Descripción" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required />
                <div className="flex gap-2">
                    <input className="w-1/2 p-3 rounded-xl border border-slate-200 text-black" placeholder="Precio" type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
                    <input className="w-1/2 p-3 rounded-xl border border-slate-200 text-black" placeholder="Stock" type="number" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} required />
                </div>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all">
                    {editingId ? 'Actualizar Producto' : 'Guardar Producto'}
                </button>
              </form>
            </div>
          </div>

         {/* LISTA DE PRODUCTOS - ACTUALIZADA */}
<div className="lg:col-span-2 grid md:grid-cols-2 gap-4">
  {productos.map((p) => (
    <div key={p._id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-slate-800 text-lg">{p.name}</h3>
        <span className="bg-blue-50 text-blue-600 text-xs font-bold px-2 py-1 rounded-full">{p.category}</span>
      </div>
      <p className="text-slate-500 text-sm mb-4 line-clamp-2">{p.description}</p>
      
      <div className="flex items-center justify-between border-t pt-4">
        <div className="flex gap-4">
            <div>
                <p className="text-xs text-slate-400 font-bold">STOCK</p>
                <p className="font-bold text-slate-800">{p.stock}</p>
            </div>
            <div>
                <p className="text-xs text-slate-400 font-bold">PRECIO</p>
                <p className="font-bold text-slate-800">${p.price}</p>
            </div>
        </div>
        <div className="flex gap-3">
            <button onClick={() => { setEditingId(p._id); setFormData(p); }} className="text-blue-500 font-bold text-sm hover:underline">Editar</button>
            <button onClick={() => deleteProduct(p._id)} className="text-red-500 font-bold text-sm hover:underline">Eliminar</button>
        </div>
      </div>
    </div>
  ))}
</div>
        </div>
      </div>
    </main>
  );
}