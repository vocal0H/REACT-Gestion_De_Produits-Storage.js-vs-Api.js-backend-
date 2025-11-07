// → Page de connexion : permet à l’utilisateur existant de se connecter

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthContext } from '../context/auth/useAuthContext'

export default function SignIn() {
  const { login } = useAuthContext()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError(null)

    const res = await login({ email, password })

    if (res.success) {
      nav('/') // redirige vers la page principale
    } else {
      setError(res.message)
    }
  }

  return (
    <div className="auth-panel">
      <h2>SIGN IN TO ACCOUNT</h2>
      <form className="auth-form" onSubmit={submit}>
        <label>Email Adresse</label>
        <input
          type="email"
          placeholder="Enter your email address..."
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password..."
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        {error && <div className="auth-error">{error}</div>}

        <button className="auth-btn" type="submit">Sign in</button>
      </form>

      <div className="auth-note">
        New user ? <a href="/register">Create an account</a>
      </div>
    </div>
  )
}
