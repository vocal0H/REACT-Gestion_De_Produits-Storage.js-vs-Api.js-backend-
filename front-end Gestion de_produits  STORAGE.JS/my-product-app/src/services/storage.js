
// Simule un mini backend via localStorage
// Remplace par src/services/api.js quand tu auras ton backend


// 3 tables avec chacunes une clé

const USERS_KEY = 'mp_users_v1'               // utilisateurs
const PRODUCTS_KEY = 'mp_products_v1'         // produits
const CURRENT_USER_KEY = 'mp_current_user_v1' // utilisateur connecté actuellement


// users hardcoded
// une fonction seed() qui ajoute des exemples de base si le localStorage est vide :
const seed = () => {
  if (!localStorage.getItem(USERS_KEY)) {
    const users = [ // 3 utilisateurs par défaut
      { id: 1, name: 'Alice Martin', email: 'alice@example.com', password: 'password1', created_at: '2025-10-29T10:15:00' },
      { id: 2, name: 'Jean Dupont', email: 'jean@example.com', password: 'password2', created_at: '2025-10-29T10:18:22' },
      { id: 3, name: 'Sarah Bernard', email: 'sarah@example.com', password: 'password3', created_at: '2025-10-29T10:20:45' }
    ]
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }

  if (!localStorage.getItem(PRODUCTS_KEY)) {
    const products = [ // 3 produits par défaut
      { id: 1, name: 'Chaussures Nike', description: 'Chaussures de sport confortables', price: 89.99, stock: 25, created_at: '2025-10-29T11:00:00' },
      { id: 2, name: 'Casque Sony WH-1000XM5', description: 'Casque Bluetooth antibruit', price: 349.00, stock: 10, created_at: '2025-10-29T11:05:00' },
      { id: 3, name: 'Clavier Logitech', description: 'Clavier mécanique RGB', price: 129.50, stock: 15, created_at: '2025-10-29T11:10:00' }
    ]
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
  }
}

seed()



export const storage = {
  // users
  getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  },
  findUserByEmail(email) {
    return this.getUsers().find(u => u.email === email)
  },
  findUserByEmailAndPassword(email, password) {
    return this.getUsers().find(u => u.email === email && u.password === password)
  },





  // Chaque fois qu’un utilisateur s’inscrit via le formulaire Register, le code appelle :
  /* Il vérifie si l’email existe déjà.

     Il récupère la liste existante (this.getUsers() → lit depuis le localStorage).

     Il ajoute le nouvel utilisateur à ce tableau.

    Il sauvegarde la liste mise à jour dans le localStorage sous la clé "mp_users_v1"
  */


  createUser({ name, email, password }) {
    if (this.findUserByEmail(email)) {
      return { success: false, message: 'Email déjà utilisé' }
    }
    const users = this.getUsers()
    const id = (users[users.length-1]?.id || 0) + 1
    const user = { id, name, email, password, created_at: new Date().toISOString() }
    users.push(user)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    return { success: true, user }
  },





  setCurrentUser(user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
  },
  getCurrentUser() {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || 'null')
  },
  removeCurrentUser() {
    localStorage.removeItem(CURRENT_USER_KEY)
  },

  // products
  getProducts() {
    return JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]')
  },
  addProduct({ name, description = '', price = 0, stock = 0 }) {
    const products = this.getProducts()
    const id = (products[products.length-1]?.id || 0) + 1
    const p = { id, name, description, price: Number(price), stock: Number(stock), created_at: new Date().toISOString() }
    products.push(p)
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
    return p
  },
  updateProduct(id, data) {
    const products = this.getProducts()
    const i = products.findIndex(p => p.id === id)
    if (i >= 0) {
      products[i] = { ...products[i], ...data }
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
    }
  },
  deleteProduct(id) {
    const products = this.getProducts().filter(p => p.id !== id)
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
  }
}
