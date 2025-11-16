import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const genres = ['Fiction','Non-Fiction','Self-Help','Education','Sci-Fi','Biography']

export default function AddBookPage({ darkMode, onAdd }){
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [genre, setGenre] = useState(genres[0])
  const [status, setStatus] = useState('Wishlist')
  const [coverFile, setCoverFile] = useState(null)
  const [coverPreview, setCoverPreview] = useState(null)

  useEffect(() => {
    if(!coverFile) return
    const reader = new FileReader()
    reader.onload = () => setCoverPreview(reader.result)
    reader.readAsDataURL(coverFile)
  }, [coverFile])

  function handleSubmit(e){
    e.preventDefault()
    const newBook = { title, author, genre, status, cover: coverPreview || 'https://via.placeholder.com/150x200?text=Book', id: Date.now() }
    onAdd(newBook)
    setTitle(''); setAuthor(''); setGenre(genres[0]); setStatus('Wishlist'); setCoverFile(null); setCoverPreview(null)
  }

  return (
    <div className={`p-6 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-[#F7FAFC] text-gray-900'}`}>
      <motion.div initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} className={`max-w-3xl mx-auto rounded-2xl p-6 shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <h2 className="text-2xl font-semibold mb-4">Add a New Book</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Book title" className="px-4 py-3 rounded-lg border w-full bg-transparent" required />
            <input value={author} onChange={e=>setAuthor(e.target.value)} placeholder="Author" className="px-4 py-3 rounded-lg border w-full bg-transparent" required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <select value={genre} onChange={e=>setGenre(e.target.value)} className="px-4 py-3 rounded-lg border bg-transparent">
              {genres.map(g => <option key={g}>{g}</option>)}
            </select>

            <select value={status} onChange={e=>setStatus(e.target.value)} className="px-4 py-3 rounded-lg border bg-transparent">
              <option>Wishlist</option><option>Reading</option><option>Completed</option>
            </select>

            <label className="flex items-center gap-3">
              <input type="file" accept="image/*" onChange={e=>setCoverFile(e.target.files[0])} className="hidden" id="coverInput" />
              <label htmlFor="coverInput" className="px-4 py-3 rounded-lg border cursor-pointer">Upload Cover</label>
              {coverPreview ? <img src={coverPreview} alt="preview" className="w-16 h-20 object-cover rounded-md" /> : <div className="w-16 h-20 bg-gray-100 rounded-md flex items-center justify-center text-xs opacity-60">No cover</div>}
            </label>
          </div>

          <div className="flex items-center gap-3">
            <button type="submit" className="px-5 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold shadow">Add to Shelf</button>
            <button type="button" onClick={()=>{ setTitle(''); setAuthor(''); setCoverFile(null); setCoverPreview(null) }} className="px-4 py-2 rounded-lg border">Clear</button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
