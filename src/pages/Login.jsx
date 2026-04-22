import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    if (password === 'admin2026') {
      localStorage.setItem('adminAuth', 'true')
      navigate('/dashboard')
    } else {
      setError('Contraseña incorrecta')
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-700 w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-5xl"></span>
          <h1 className="text-2xl font-black text-white mt-2">PARCE EMPANADAS</h1>
          <p className="text-zinc-400 text-sm mt-1">Panel de Administración</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-zinc-400 text-sm mb-1 block">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Ingresa tu contraseña"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
            />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button
            type="submit"
            className="w-full bg-amber-400 text-zinc-950 py-3 rounded-xl font-black text-lg hover:bg-amber-300 transition-colors"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  )
}