// → Gère la liste des produits et les actions (ajouter, modifier, supprimer)


import React, { createContext, useContext, useEffect, useState } from 'react'
import { storage } from '../services/storage'

const ProductContext = createContext()

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([])

  useEffect(() => {
    setProducts(storage.getProducts())
  }, [])

  const addProduct = (p) => {
    const prod = storage.addProduct(p)
    setProducts(storage.getProducts())
    return prod
  }

  const updateProduct = (id, data) => {
    storage.updateProduct(id, data)
    setProducts(storage.getProducts())
  }

  const removeProduct = (id) => {
    storage.deleteProduct(id)
    setProducts(storage.getProducts())
  }

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, removeProduct }}>
      {children}
    </ProductContext.Provider>
  )
}

export function useProductContext() {
  return useContext(ProductContext)
}
