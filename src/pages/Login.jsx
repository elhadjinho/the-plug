import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { motion } from 'framer-motion'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError('Email ou mot de passe incorrect.')
    } else {
      navigate('/dashboard')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#111111] text-white flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }} className="w-full max-w-sm">

        <div className="mb-10 text-center">
          <div className="text-2xl font-black uppercase tracking-widest mb-2">The Plug</div>
          <div className="text-xs uppercase tracking-[0.2em] text-white/35">Accès admin</div>
        </div>

        <div className="bg-white/[0.04] border border-white/10 p-8">
          <p className="text-xs uppercase tracking-widest font-bold mb-8 pb-6 border-b border-white/10">Connexion</p>

          <form onSubmit={handleLogin} noValidate>
            <div className="mb-5">
              <label className="block text-[10px] uppercase tracking-widest text-white/45 mb-2">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="votre@email.com" required
                className="w-full bg-[#0e0e0e] border border-white/15 text-white text-sm px-4 py-3 outline-none focus:border-white/40 transition-all placeholder:text-white/25"
              />
            </div>
            <div className="mb-8">
              <label className="block text-[10px] uppercase tracking-widest text-white/45 mb-2">Mot de passe</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" required
                className="w-full bg-[#0e0e0e] border border-white/15 text-white text-sm px-4 py-3 outline-none focus:border-white/40 transition-all placeholder:text-white/25"
              />
            </div>

            {error && <p className="text-red-400 text-xs mb-4 tracking-wide">{error}</p>}

            <button type="submit" disabled={loading}
              className="w-full bg-white text-black py-3.5 text-xs font-bold uppercase tracking-widest hover:opacity-80 transition-opacity disabled:opacity-40">
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  )
}

export default Login
