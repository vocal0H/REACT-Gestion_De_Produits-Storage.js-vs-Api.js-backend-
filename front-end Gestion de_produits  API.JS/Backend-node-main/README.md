# Backend Node.js + Express + SQLite + JWT

Backend complet avec authentification JWT et CRUD sur une table products.

## Structure du projet

```
Backend-node/
├── server.js           # Serveur principal avec toutes les routes
├── db.js              # Configuration de la base de données SQLite
├── authMiddleware.js  # Middleware d'authentification JWT
├── .env               # Variables d'environnement
├── package.json       # Dépendances du projet
├── database.sqlite    # Base de données (créée automatiquement)
└── README.md          # Documentation
```

## Installation

1. Installer les dépendances :

```bash
npm install
```

2. Le fichier `.env` est déjà configuré avec une clé JWT. **En production, changez la clé JWT_SECRET !**

3. Lancer le serveur :

```bash
npm start
```

Ou en mode développement avec nodemon :

```bash
npm run dev
```

Le serveur démarre sur `http://localhost:3000`

## Base de données

La base de données SQLite contient 2 tables :

### Table `users`
- `id` : INTEGER PRIMARY KEY AUTOINCREMENT
- `name` : TEXT NOT NULL
- `email` : TEXT UNIQUE NOT NULL
- `password` : TEXT NOT NULL (hashé avec bcrypt)
- `created_at` : DATETIME

### Table `products`
- `id` : INTEGER PRIMARY KEY AUTOINCREMENT
- `name` : TEXT NOT NULL
- `description` : TEXT
- `price` : REAL NOT NULL
- `stock` : INTEGER NOT NULL
- `created_at` : DATETIME

## Routes API

### Authentification

#### 1. Créer un utilisateur
```bash
POST /api/register
```

**Body (JSON):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Exemple avec curl:**
```bash
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

**Réponse:**
```json
{
  "message": "Utilisateur créé avec succès",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### 2. Se connecter (obtenir un token JWT)
```bash
POST /api/login
```

**Body (JSON):**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Exemple avec curl:**
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

**Réponse:**
```json
{
  "message": "Connexion réussie",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Note:** Le token est valable pendant 2 heures.

---

### CRUD Products (Authentification requise)

Pour toutes les routes suivantes, vous devez inclure le token JWT dans le header :
```
Authorization: Bearer <votre_token>
```

#### 3. Lister tous les produits
```bash
GET /api/products
```

**Exemple avec curl:**
```bash
curl -X GET http://localhost:3000/api/products \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

**Réponse:**
```json
{
  "products": [
    {
      "id": 1,
      "name": "Laptop",
      "description": "Ordinateur portable",
      "price": 999.99,
      "stock": 10,
      "created_at": "2024-01-15 10:30:00"
    }
  ]
}
```

#### 4. Afficher un produit spécifique
```bash
GET /api/products/:id
```

**Exemple avec curl:**
```bash
curl -X GET http://localhost:3000/api/products/1 \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

**Réponse:**
```json
{
  "product": {
    "id": 1,
    "name": "Laptop",
    "description": "Ordinateur portable",
    "price": 999.99,
    "stock": 10,
    "created_at": "2024-01-15 10:30:00"
  }
}
```

#### 5. Créer un nouveau produit
```bash
POST /api/products
```

**Body (JSON):**
```json
{
  "name": "Laptop",
  "description": "Ordinateur portable haute performance",
  "price": 999.99,
  "stock": 10
}
```

**Exemple avec curl:**
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI" \
  -H "Content-Type: application/json" \
  -d '{"name":"Laptop","description":"Ordinateur portable","price":999.99,"stock":10}'
```

**Réponse:**
```json
{
  "message": "Produit créé avec succès",
  "product": {
    "id": 1,
    "name": "Laptop",
    "description": "Ordinateur portable",
    "price": 999.99,
    "stock": 10
  }
}
```

#### 6. Mettre à jour un produit
```bash
PUT /api/products/:id
```

**Body (JSON):** (tous les champs sont optionnels)
```json
{
  "name": "Laptop Pro",
  "description": "Ordinateur portable professionnel",
  "price": 1299.99,
  "stock": 5
}
```

**Exemple avec curl:**
```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI" \
  -H "Content-Type: application/json" \
  -d '{"name":"Laptop Pro","price":1299.99,"stock":5}'
```

**Réponse:**
```json
{
  "message": "Produit mis à jour avec succès",
  "product": {
    "id": 1,
    "name": "Laptop Pro",
    "description": "Ordinateur portable professionnel",
    "price": 1299.99,
    "stock": 5
  }
}
```

#### 7. Supprimer un produit
```bash
DELETE /api/products/:id
```

**Exemple avec curl:**
```bash
curl -X DELETE http://localhost:3000/api/products/1 \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

**Réponse:**
```json
{
  "message": "Produit supprimé avec succès"
}
```

## Gestion des erreurs

L'API retourne des codes HTTP appropriés :

- `200` : Succès
- `201` : Ressource créée
- `400` : Erreur de validation
- `401` : Non authentifié ou token invalide/expiré
- `404` : Ressource non trouvée
- `500` : Erreur serveur

### Exemples d'erreurs

**Token manquant:**
```json
{
  "error": "Token manquant. Utilisez Authorization: Bearer <token>"
}
```

**Token expiré:**
```json
{
  "error": "Token expiré"
}
```

**Produit non trouvé:**
```json
{
  "error": "Produit non trouvé"
}
```

## Test rapide

Voici un script de test complet :

```bash
# 1. Créer un utilisateur
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123"}'

# 2. Se connecter et récupérer le token
TOKEN=$(curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}' \
  | grep -o '"token":"[^"]*' | cut -d'"' -f4)

echo "Token: $TOKEN"

# 3. Créer un produit
curl -X POST http://localhost:3000/api/products \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"iPhone 15","description":"Smartphone Apple","price":999,"stock":50}'

# 4. Lister tous les produits
curl -X GET http://localhost:3000/api/products \
  -H "Authorization: Bearer $TOKEN"
```

## Sécurité

- Les mots de passe sont hashés avec bcrypt (10 rounds)
- Les tokens JWT expirent après 2 heures
- En production, changez la valeur de `JWT_SECRET` dans le fichier `.env`
- Utilisez HTTPS en production

## Technologies utilisées

- **Node.js** : Runtime JavaScript
- **Express** : Framework web
- **SQLite3** : Base de données
- **bcryptjs** : Hashage des mots de passe
- **jsonwebtoken** : Génération et validation des JWT
- **dotenv** : Gestion des variables d'environnement
- **cors** : Gestion des requêtes cross-origin

## Licence

ISC
