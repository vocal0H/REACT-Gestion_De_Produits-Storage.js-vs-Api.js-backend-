const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const db = require('./db');
const authMiddleware = require('./authMiddleware');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// ============================================
// ROUTES D'AUTHENTIFICATION
// ============================================

// POST /api/register - Créer un nouvel utilisateur
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Tous les champs sont requis' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Le mot de passe doit contenir au moins 6 caractères' });
    }

    // Vérifier si l'email existe déjà
    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
      if (err) {
        return res.status(500).json({ error: 'Erreur serveur' });
      }

      if (user) {
        return res.status(400).json({ error: 'Cet email est déjà utilisé' });
      }

      // Hasher le mot de passe
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insérer l'utilisateur
      db.run(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        [name, email, hashedPassword],
        function(err) {
          if (err) {
            return res.status(500).json({ error: 'Erreur lors de la création de l\'utilisateur' });
          }

          res.status(201).json({
            message: 'Utilisateur créé avec succès',
            user: {
              id: this.lastID,
              name,
              email
            }
          });
        }
      );
    });
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// POST /api/login - Connexion et génération du token JWT
app.post('/api/login', (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email et mot de passe requis' });
    }

    // Rechercher l'utilisateur
    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
      if (err) {
        return res.status(500).json({ error: 'Erreur serveur' });
      }

      if (!user) {
        return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
      }

      // Vérifier le mot de passe
      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
      }

      // Générer le token JWT (valable 2h)
      const token = jwt.sign(
        { id: user.id, email: user.email, name: user.name },
        process.env.JWT_SECRET,
        { expiresIn: '2h' }
      );

      res.json({
        message: 'Connexion réussie',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// ============================================
// ROUTES PRODUCTS (CRUD) - Authentification requise
// ============================================

// GET /api/products - Lister tous les produits
app.get('/api/products', authMiddleware, (req, res) => {
  db.all('SELECT * FROM products ORDER BY created_at DESC', [], (err, products) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur lors de la récupération des produits' });
    }
    res.json({ products });
  });
});

// GET /api/products/:id - Afficher un produit spécifique
app.get('/api/products/:id', authMiddleware, (req, res) => {
  const { id } = req.params;

  db.get('SELECT * FROM products WHERE id = ?', [id], (err, product) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }

    if (!product) {
      return res.status(404).json({ error: 'Produit non trouvé' });
    }

    res.json({ product });
  });
});

// POST /api/products - Créer un nouveau produit
app.post('/api/products', authMiddleware, (req, res) => {
  const { name, description, price, stock } = req.body;

  // Validation
  if (!name || price === undefined || stock === undefined) {
    return res.status(400).json({ error: 'Les champs name, price et stock sont requis' });
  }

  if (price < 0 || stock < 0) {
    return res.status(400).json({ error: 'Le prix et le stock doivent être positifs' });
  }

  db.run(
    'INSERT INTO products (name, description, price, stock) VALUES (?, ?, ?, ?)',
    [name, description || '', price, stock],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Erreur lors de la création du produit' });
      }

      res.status(201).json({
        message: 'Produit créé avec succès',
        product: {
          id: this.lastID,
          name,
          description,
          price,
          stock
        }
      });
    }
  );
});

// PUT /api/products/:id - Mettre à jour un produit
app.put('/api/products/:id', authMiddleware, (req, res) => {
  const { id } = req.params;
  const { name, description, price, stock } = req.body;

  // Vérifier que le produit existe
  db.get('SELECT * FROM products WHERE id = ?', [id], (err, product) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }

    if (!product) {
      return res.status(404).json({ error: 'Produit non trouvé' });
    }

    // Préparer les valeurs à mettre à jour (garder les anciennes si non fournies)
    const updatedName = name !== undefined ? name : product.name;
    const updatedDescription = description !== undefined ? description : product.description;
    const updatedPrice = price !== undefined ? price : product.price;
    const updatedStock = stock !== undefined ? stock : product.stock;

    // Validation
    if (updatedPrice < 0 || updatedStock < 0) {
      return res.status(400).json({ error: 'Le prix et le stock doivent être positifs' });
    }

    db.run(
      'UPDATE products SET name = ?, description = ?, price = ?, stock = ? WHERE id = ?',
      [updatedName, updatedDescription, updatedPrice, updatedStock, id],
      (err) => {
        if (err) {
          return res.status(500).json({ error: 'Erreur lors de la mise à jour du produit' });
        }

        res.json({
          message: 'Produit mis à jour avec succès',
          product: {
            id: parseInt(id),
            name: updatedName,
            description: updatedDescription,
            price: updatedPrice,
            stock: updatedStock
          }
        });
      }
    );
  });
});

// DELETE /api/products/:id - Supprimer un produit
app.delete('/api/products/:id', authMiddleware, (req, res) => {
  const { id } = req.params;

  // Vérifier que le produit existe
  db.get('SELECT * FROM products WHERE id = ?', [id], (err, product) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }

    if (!product) {
      return res.status(404).json({ error: 'Produit non trouvé' });
    }

    db.run('DELETE FROM products WHERE id = ?', [id], (err) => {
      if (err) {
        return res.status(500).json({ error: 'Erreur lors de la suppression du produit' });
      }

      res.json({ message: 'Produit supprimé avec succès' });
    });
  });
});

// ============================================
// ROUTE DE BASE
// ============================================

app.get('/', (req, res) => {
  res.json({
    message: 'Backend Node.js + Express + SQLite + JWT',
    endpoints: {
      auth: {
        register: 'POST /api/register',
        login: 'POST /api/login'
      },
      products: {
        list: 'GET /api/products',
        get: 'GET /api/products/:id',
        create: 'POST /api/products',
        update: 'PUT /api/products/:id',
        delete: 'DELETE /api/products/:id'
      }
    }
  });
});

// ============================================
// DÉMARRAGE DU SERVEUR
// ============================================

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
