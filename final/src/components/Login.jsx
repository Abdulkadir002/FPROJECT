"use client"

import { useState } from "react"
import "./Auth.css"

export default function Login({ onLogin, onSwitchToRegister }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")

    if (!email || !password) {
      setError("Please fill in all fields")
      return
    }

    const users = JSON.parse(localStorage.getItem("users")) || []
    const user = users.find((u) => u.email === email && u.password === password)

    if (user) {
      onLogin({ email: user.email, role: user.role })
    } else {
      setError("Invalid email or password")
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Inventory Management System</h1>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="btn-primary">
            Login
          </button>
        </form>
        <p className="auth-link">
          Don't have an account?{" "}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              onSwitchToRegister()
            }}
          >
            Register here
          </a>
        </p>
      </div>
    </div>
  )
}
