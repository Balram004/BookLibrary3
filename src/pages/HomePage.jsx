import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function HomePage({ darkMode, demoBooks }){
  const { user } = useAuth()
  return (
    <div className={`p-6 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-[#F7FAFC] text-gray-900'}`}>
      <motion.header initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}} className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl font-extrabold">Welcome {user ? user.name : 'to BookVault'}</h1>
            <p className="mt-4 text-lg opacity-80">Your modern animated personal library.</p>
            <div className="mt-6 flex gap-3">
              <Link to="/add" className="px-5 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold shadow">Add Book</Link>
              <Link to="/saved" className="px-5 py-3 rounded-lg border">Saved</Link>
            </div>
          </div>
          <div className="rounded-2xl p-6 shadow-md bg-white">
            <h3 className="text-xl font-semibold mb-4">Recently Added</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {demoBooks.map((b,i)=>(
                <motion.div whileHover={{y:-6}} key={i} className="rounded-xl overflow-hidden shadow-sm bg-gray-50">
                  <img src={b.cover} alt={b.title} className="w-full h-36 object-cover" />
                  <div className="p-3">
                    <div className="font-semibold text-sm truncate">{b.title}</div>
                    <div className="text-xs opacity-70">{b.author}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.header>
    </div>
  )
}
