
// → Page principale après connexion : contient le formulaire d’ajout de produit et la liste des produits

import React from 'react'
import { useAuth } from '../hooks/useAuth'
import { useProductContext } from '../context/ProductContext'
import ProductForm from '../components/ProductForm'
import ProductTable from '../components/ProductTable'

export default function Dashboard() {
  const { user } = useAuth()
  const { products } = useProductContext()

  if (!user) {
    return (
      <div className="center">
        <h2>MY PRODUCT — Gestion de produit</h2>
        <p>Vous devez vous connecter pour gérer les produits.</p>
      </div>
    )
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
          <ProductTable products={products} />
        </div>
      </div>
    </div>
  )
}
