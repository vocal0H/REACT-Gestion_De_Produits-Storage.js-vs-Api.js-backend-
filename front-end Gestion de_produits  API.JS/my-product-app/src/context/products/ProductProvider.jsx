// src/context/products/ProductProvider.jsx
import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { ProductContext } from './ProductContext';

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      const data = Array.isArray(res.data)
        ? res.data
        : res.data.products || []; // ✅ si ton backend renvoie { products: [...] }
      setProducts(data);
    } catch (err) {
      console.error('Erreur chargement produits', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async (product) => {
    try {
      const newProduct = {
        name: product.name,
        price: Number(product.price) || 0,
        stock: Number(product.stock) || 0,
      };

      const res = await api.post('/products', newProduct);
      console.log('🆕 Produit créé =>', res.data);

      // ✅ Utilise la vraie donnée renvoyée par le backend
      const created = res.data.product || res.data;
      setProducts((prev) => [...prev, created]);
    } catch (err) {
      console.error('Erreur ajout produit', err);
    }
  };

  // ✏️ Corrigé : Modifier un produit
  const updateProduct = async (id, updated) => {
    try {
      const clean = {
        name: updated.name?.trim() || '',
        price: Number(updated.price) || 0,
        stock: Number(updated.stock) || 0,
      };

      const res = await api.put(`/products/${id}`, clean);
      console.log('✏️ Produit modifié =>', res.data);

      // ✅ Récupère le vrai produit renvoyé par le backend
      const updatedProduct = res.data.product || res.data;

      setProducts((prev) =>
        prev.map((p) =>
          p.id === id || p._id === id ? { ...p, ...updatedProduct } : p
        )
      );
    } catch (err) {
      console.error('Erreur modification produit', err);
    }
  };

  const removeProduct = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id && p._id !== id));
    } catch (err) {
      console.error('Erreur suppression produit', err);
    }
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        fetchProducts,
        addProduct,
        updateProduct,
        removeProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}
