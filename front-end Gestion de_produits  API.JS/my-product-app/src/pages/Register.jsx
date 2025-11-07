// → Page d’inscription : crée un nouveau compte utilisateur et le stocke dans localStorage.

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthContext } from '../context/auth/useAuthContext'

export default function Register() {
  const { register } = useAuthContext()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState(null)
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError(null)

    if (password !== confirm) {
      setError('Les mots de passe ne correspondent pas')
      return
    }

    const res = await register({ name, email, password })

    if (res.success) {
      nav('/') // redirige vers la page principale après inscription
    } else {
      setError(res.message)
    }
  }

  return (
    <div className="auth-panel">
      <h2>REGISTER YOUR ACCOUNT</h2>
      <form className="auth-form" onSubmit={submit}>
        <label>Name</label>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Enter your full name"
          required
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Enter your password..."
          required
        />

        <label>Confirm Password</label>
        <input
          type="password"
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          placeholder="Enter your password again..."
          required
        />

        {error && <div className="auth-error">{error}</div>}

        <button className="auth-btn" type="submit">
          Sign up
        </button>
      </form>

      <div className="auth-note">
        Already have an account ? <a href="/signin">Sign in</a>
      </div>
    </div>
  )
}
