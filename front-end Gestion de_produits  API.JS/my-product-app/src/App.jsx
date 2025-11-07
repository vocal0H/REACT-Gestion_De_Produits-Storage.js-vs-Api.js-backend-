import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthContext } from './context/auth/useAuthContext'

// Pages
import SignIn from './pages/Signin'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'

// Contexte produit
import { ProductProvider } from './context/products/ProductProvider'

export default function App() {
  const { user } = useAuthContext()

  return (
    <ProductProvider>
      <Routes>
        {/* Redirige vers Dashboard si connecté */}
        <Route path="/" element={user ? <Dashboard /> : <Navigate to="/signin" />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/register" element={<Register />} />
        {/* Route par défaut */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </ProductProvider>
  )
}
