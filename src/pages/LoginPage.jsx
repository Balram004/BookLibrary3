import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'

export default function LoginPage(){
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleLogin(e){
    e.preventDefault()
    const ok = login(email, password)
    if(ok) navigate('/')
    else setError('Invalid email or password')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600">
      <motion.div initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-4 text-center">Welcome back</h2>
        <form onSubmit={handleLogin} className="space-y-3">
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="Email" className="w-full p-3 border rounded-lg" required />
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="w-full p-3 border rounded-lg" required />
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <button type="submit" className="w-full py-3 bg-indigo-600 text-white rounded-lg">Login</button>
        </form>
        <p className="text-sm text-center mt-4">No account? <Link to="/signup" className="text-indigo-600">Sign up</Link></p>
      </motion.div>
    </div>
  )
}
