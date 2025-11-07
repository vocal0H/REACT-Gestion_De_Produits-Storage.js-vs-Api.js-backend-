
// → Point d’entrée principal : monte l’application React, englobe les contextes (AuthProvider, ProductProvider)


import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AuthProvider } from './context/auth/AuthProvider';


import { ProductProvider } from './context/products/ProductProvider'


import './styles/auth.css'
import './styles/products.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ProductProvider>
          <App />
        </ProductProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
