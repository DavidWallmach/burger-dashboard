const fs = require('fs');

const dashboard = `import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function Dashboard() {
  const navigate = useNavigate()
  const [ventas, setVentas] = useState({ hoy: { total: 0, count: 0 }, mes: { total: 0, count: 0 } })
  const [pedidos, setPedidos] = useState([])
  const [top20, setTop20] = useState([])

  useEffect(() => {
    if (!localStorage.getItem('adminAuth')) navigate('/')
    cargarDatos()
  }, [])

  const cargarDatos = async () => {
    try {
      const [ventasRes, pedidosRes, top20Res] = await Promise.all([
        API.get('/pedidos/stats/ventas'),
        API.get('/pedidos/estado/pendiente'),
        API.get('/usuarios/stats/top20')
      ])
      setVentas(ventasRes.data)
      setPedidos(pedidosRes.data)
      setTop20(top20Res.data)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const cerrarSesion = () => {
    localStorage.removeItem('adminAuth')
    navigate('/')
  }

  const chartData = [
    { name: 'Hoy', ventas: ventas.hoy.total },
    { name: 'Mes', ventas: ventas.mes.total }
  ]

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <nav className="bg-zinc-900 border-b border-zinc-700 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl">Burger Shop Admin</span>
        </div>
        <button onClick={cerrarSesion} className="text-zinc-400 hover:text-white">
          Cerrar sesion
        </button>
      </nav>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-700">
            <p className="text-zinc-400 text-sm">Ventas Hoy</p>
            <p className="text-3xl font-black text-amber-400">${ventas.hoy.total}</p>
            <p className="text-zinc-500 text-sm">{ventas.hoy.count} pedidos</p>
          </div>
          <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-700">
            <p className="text-zinc-400 text-sm">Ventas del Mes</p>
            <p className="text-3xl font-black text-amber-400">${ventas.mes.total}</p>
            <p className="text-zinc-500 text-sm">{ventas.mes.count} pedidos</p>
          </div>
          <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-700">
            <p className="text-zinc-400 text-sm">Pedidos Pendientes</p>
            <p className="text-3xl font-black text-red-400">{pedidos.length}</p>
            <p className="text-zinc-500 text-sm">En cola</p>
          </div>
          <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-700">
            <p className="text-zinc-400 text-sm">Top Clientes</p>
            <p className="text-3xl font-black text-green-400">{top20.length}</p>
            <p className="text-zinc-500 text-sm">Registrados</p>
          </div>
        </div>
        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-700 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-black">Ventas</h2>
            <button onClick={cargarDatos} className="bg-amber-400 text-zinc-950 px-4 py-2 rounded-full text-sm font-bold">
              Actualizar
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" stroke="#71717a" />
              <YAxis stroke="#71717a" />
              <Tooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46' }} />
              <Bar dataKey="ventas" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-700">
            <h2 className="text-xl font-black mb-4">Pedidos Pendientes</h2>
            {pedidos.length === 0 ? (
              <p className="text-zinc-500">No hay pedidos pendientes</p>
            ) : (
              <div className="space-y-3">
                {pedidos.slice(0, 5).map(pedido => (
                  <div key={pedido._id} className="bg-zinc-800 rounded-xl p-4">
                    <div className="flex justify-between items-center">
                      <p className="font-bold text-white">{pedido.telefono}</p>
                      <span className="bg-amber-400 text-zinc-950 px-2 py-1 rounded-full text-xs font-bold">
                        {pedido.total}
                      </span>
                    </div>
                    <p className="text-zinc-400 text-sm mt-1">
                      {pedido.items.map(i => i.cantidad + 'x ' + i.nombre).join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-700">
            <h2 className="text-xl font-black mb-4">Top Clientes</h2>
            {top20.length === 0 ? (
              <p className="text-zinc-500">No hay clientes registrados</p>
            ) : (
              <div className="space-y-3">
                {top20.slice(0, 5).map((cliente, index) => (
                  <div key={cliente._id} className="bg-zinc-800 rounded-xl p-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className="text-amber-400 font-black">#{index + 1}</span>
                      <div>
                        <p className="font-bold text-white">{cliente.telefono}</p>
                        <p className="text-zinc-400 text-sm">{cliente.totalPedidos} pedidos</p>
                      </div>
                    </div>
                    <span className="text-green-400 font-black">{cliente.totalGastado}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
`;

fs.writeFileSync('src/pages/Dashboard.jsx', dashboard);
console.log('Dashboard creado correctamente!');