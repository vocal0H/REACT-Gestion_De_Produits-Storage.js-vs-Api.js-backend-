
// → Formulaire pour ajouter un produit (nom, prix, stock)


import React, { useState } from 'react'
import { useProductContext } from '../context/ProductContext'

export default function ProductForm() {
  const { addProduct } = useProductContext()
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [stock, setStock] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!name || price === '' || stock === '') return
    addProduct({ name, price: parseFloat(price), stock: parseInt(stock, 10) })
    setName(''); setPrice(''); setStock('')
  }

  return (
    <form className="product-form" onSubmit={submit}>
      <label>Nom du produit</label>
      <input value={name} onChange={e => setName(e.target.value)} required />
      <label>Prix</label>
      <input type="number" step="0.01" value={price} onChange={e => setPrice(e.target.value)} required />
      <label>Stock</label>
      <input type="number" value={stock} onChange={e => setStock(e.target.value)} required />
      <button className="add-btn" type="submit">Ajouter</button>
    </form>
  )
}
