import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import AddBookPage from './pages/AddBookPage'
import SavedBooks from './pages/SavedBooks'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import { AnimatePresence, motion } from 'framer-motion'
import { AuthProvider } from './context/AuthContext'

export default function App(){
  const [darkMode, setDarkMode] = useState(false)
  const [books, setBooks] = useState(() => {
    try {
      const raw = localStorage.getItem('bv_books')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(()=> {
    localStorage.setItem('bv_books', JSON.stringify(books))
  },[books])

  function handleAdd(book){
    setBooks(s => [book, ...s])
  }

  return (
    <AuthProvider>
      <Router>
        <AnimatePresence mode="wait">
          <motion.div
            key={darkMode ? 'dark' : 'light'}
            initial={{opacity:0}}
            animate={{opacity:1}}
            exit={{opacity:0}}
            transition={{duration:0.4}}
            className={`min-h-screen ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-900'}`}
          >
            <Navbar darkMode={darkMode} toggleDark={() => setDarkMode(d => !d)} />
            <main className="min-h-[70vh]">
              <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/" element={<HomePage darkMode={darkMode} demoBooks={books.slice(0,6)} />} />
                <Route path="/add" element={<AddBookPage darkMode={darkMode} onAdd={handleAdd} />} />
                <Route path="/saved" element={<SavedBooks darkMode={darkMode} books={books} />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </main>
            <footer className={`py-6 text-center text-sm opacity-80 ${darkMode ? 'bg-gray-900 text-gray-400' : 'bg-gray-50 text-gray-600'}`}>
              Made with ❤️ — BookVault Modern Auth
            </footer>
          </motion.div>
        </AnimatePresence>
      </Router>
    </AuthProvider>
  )
}
