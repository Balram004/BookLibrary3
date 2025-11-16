import React from 'react'
import { motion } from 'framer-motion'

export default function SavedBooks({ darkMode, books }){
  return (
    <div className={`p-6 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-[#F7FAFC] text-gray-900'}`}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Saved Books</h2>
        {books.length === 0 ? <div className="p-6 rounded-lg border border-dashed text-center opacity-80">No saved books yet — add something!</div> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {books.map(b => (
              <motion.div key={b.id} whileHover={{ scale: 1.03 }} className={`rounded-xl overflow-hidden shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <img src={b.cover} alt={b.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <div className="font-semibold">{b.title}</div>
                  <div className="text-sm opacity-70">{b.author}</div>
                  <div className="mt-2 text-xs opacity-60">{b.genre} • {b.status}</div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
