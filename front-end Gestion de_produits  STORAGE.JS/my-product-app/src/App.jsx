
// → Gère la navigation entre les pages (SignIn, Register, Dashboard) et affiche le header avec la session utilisateur

import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import SignIn from './pages/SignIn'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import { useAuth } from './hooks/useAuth'

export default function App() {
  const { user, signOut } = useAuth()

  return (
    <div className="app">
      <header className="app-header">
        <h1>MY PRODUCT</h1>
        <nav>
          {user ? (
            <>
              <span>Bonjour {user.name}</span>
              <button className="link-btn" onClick={signOut}>Se déconnecter</button>
            </>
          ) : (
            <>
              <Link to="/signin">Se connecter</Link>
              <Link to="/register">S'inscrire</Link>
            </>
          )}
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </div>
  )
}
