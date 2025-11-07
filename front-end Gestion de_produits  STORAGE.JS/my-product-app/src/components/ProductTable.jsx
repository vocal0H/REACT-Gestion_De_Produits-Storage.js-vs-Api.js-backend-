
// → Tableau dynamique qui affiche, modifie et supprime les produits



import React, { useState } from 'react'
import { useProductContext } from '../context/ProductContext'

export default function ProductTable({ products }) {
  const { updateProduct, removeProduct } = useProductContext()
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ name: '', price: '', stock: '' })

  const startEdit = (p) => {
    setEditingId(p.id)
    setForm({ name: p.name, price: p.price, stock: p.stock })
  }

  const saveEdit = (id) => {
    updateProduct(id, { name: form.name, price: Number(form.price), stock: Number(form.stock) })
    setEditingId(null)
  }

  if (!products || products.length === 0) {
    return <div className="empty">Aucun produit disponible</div>
  }

  return (
    <table className="product-table">
      <thead>
        <tr><th>Nom</th><th>Prix</th><th>Stock</th><th>Actions</th></tr>
      </thead>
      <tbody>
        {products.map(p => (
          <tr key={p.id}>
            <td>
              {editingId === p.id ? (
                <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              ) : p.name}
            </td>
            <td>
              {editingId === p.id ? (
                <input type="number" step="0.01" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
              ) : `${p.price} €`}
            </td>
            <td>
              {editingId === p.id ? (
                <input type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} />
              ) : p.stock}
            </td>
            <td className="actions">
              {editingId === p.id ? (
                <>
                  <button onClick={() => saveEdit(p.id)}>Save</button>
                  <button onClick={() => setEditingId(null)}>Cancel</button>
                </>
              ) : (
                <>
                  <button onClick={() => startEdit(p)}>Modifier</button>
                  <button onClick={() => { if (confirm('Supprimer ce produit ?')) removeProduct(p.id) }}>Supprimer</button>
                </>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
