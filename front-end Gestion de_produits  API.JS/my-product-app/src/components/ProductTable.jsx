import React, { useState } from 'react';
import { useProductContext } from '../context/products/useProductContext';

export default function ProductTable({ products }) {
  const { updateProduct, removeProduct } = useProductContext();
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', price: '', stock: '' });

  const getId = (p) => p.id ?? p._id ?? p.productId; // ✅ sécurité

  const startEdit = (p) => {
    setEditingId(getId(p));
    setForm({
      name: p.name ?? '',
      price: p.price ?? 0,
      stock: p.stock ?? 0,
    });
  };

  const saveEdit = (id) => {
    updateProduct(id, {
      name: form.name,
      price: Number(form.price),
      stock: Number(form.stock),
    });
    setEditingId(null);
  };

  if (!Array.isArray(products) || products.length === 0) {
    return <div className="empty">Aucun produit disponible</div>;
  }

  return (
    <table className="product-table">
      <thead>
        <tr>
          <th>Nom</th>
          <th>Prix</th>
          <th>Stock</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p, index) => {
          const id = getId(p) ?? `temp-${index}`;
          return (
            <tr key={id}>
              <td>
                {editingId === id ? (
                  <input
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                  />
                ) : (
                  p.name || '—'
                )}
              </td>
              <td>
                {editingId === id ? (
                  <input
                    type="number"
                    step="0.01"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                  />
                ) : (
                  `${p.price ?? 0} €`
                )}
              </td>
              <td>
                {editingId === id ? (
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(e) =>
                      setForm({ ...form, stock: e.target.value })
                    }
                  />
                ) : (
                  p.stock ?? 0
                )}
              </td>
              <td className="actions">
                {editingId === id ? (
                  <>
                    <button onClick={() => saveEdit(id)}>💾</button>
                    <button onClick={() => setEditingId(null)}>✖</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(p)}>✏️</button>
                    <button
                      onClick={() => {
                        if (confirm('Supprimer ce produit ?'))
                          removeProduct(id);
                      }}
                    >
                      🗑️
                    </button>
                  </>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
