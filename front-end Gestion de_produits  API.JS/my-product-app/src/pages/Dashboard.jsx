import React from 'react';
import { useAuthContext } from '../context/auth/useAuthContext';
import { useProductContext } from '../context/products/useProductContext';
import ProductForm from '../components/ProductForm';
import ProductTable from '../components/ProductTable';

export default function Dashboard() {
  const { user } = useAuthContext();
  const { products } = useProductContext();

  if (!user) {
    return (
      <div className="center">
        <h2>MY PRODUCT — Gestion de produit</h2>
        <p>Vous devez vous connecter pour gérer les produits.</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h2>Gestion de Produit</h2>
      <div className="flex-row">
        <div className="card">
          <h3>Ajouter un produit</h3>
          <ProductForm />
        </div>
        <div className="card wide">
          <h3>Liste des produits</h3>
          {/* ✅ On passe directement le tableau */}
          <ProductTable products={products} />
        </div>
      </div>
    </div>
  );
}
