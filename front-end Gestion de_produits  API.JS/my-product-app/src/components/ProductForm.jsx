import React, { useState } from 'react';
import { useProductContext } from '../context/products/useProductContext';

export default function ProductForm() {
  const { addProduct } = useProductContext();

  const [form, setForm] = useState({
    name: '',
    price: '',
    stock: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      alert('Le nom du produit est obligatoire');
      return;
    }

    await addProduct({
      name: form.name,
      price: Number(form.price) || 0,
      stock: Number(form.stock) || 0,
    });

    // Reset du formulaire
    setForm({ name: '', price: '', stock: '' });
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Nom du produit</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Prix (€)</label>
        <input
          type="number"
          name="price"
          step="0.01"
          value={form.price}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Stock</label>
        <input
          type="number"
          name="stock"
          value={form.stock}
          onChange={handleChange}
        />
      </div>

      <button type="submit">Ajouter</button>
    </form>
  );
}
