import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'

export default function SignupPage(){
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [avatarPreview, setAvatarPreview] = useState(null)
  const [error, setError] = useState('')

  function handleFile(f){
    if(!f) return
    const reader = new FileReader()
    reader.onload = () => setAvatarPreview(reader.result)
    reader.readAsDataURL(f)
  }

  function handleSignup(e){
    e.preventDefault()
    const ok = signup(name, email, password, avatarPreview)
    if(ok) navigate('/')
    else setError('Email already registered')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-600">
      <motion.div initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-4 text-center">Create account</h2>
        <form onSubmit={handleSignup} className="space-y-3">
          <input value={name} onChange={e=>setName(e.target.value)} type="text" placeholder="Full name" className="w-full p-3 border rounded-lg" required />
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="Email" className="w-full p-3 border rounded-lg" required />
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="w-full p-3 border rounded-lg" required />
          <input type="file" accept="image/*" onChange={e=>handleFile(e.target.files[0])} />
          {avatarPreview && <img src={avatarPreview} alt="avatar" className="w-16 h-16 rounded-md mt-2" />}
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <button type="submit" className="w-full py-3 bg-pink-600 text-white rounded-lg">Sign up</button>
        </form>
        <p className="text-sm text-center mt-4">Already have account? <Link to="/login" className="text-pink-600">Login</Link></p>
      </motion.div>
    </div>
  )
}
