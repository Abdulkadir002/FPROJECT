"use client"

import { useState, useEffect } from "react"
import "./App.css"
import Login from "./components/Login"
import Register from "./components/Register"
import Dashboard from "./components/Dashboard"
import InventoryManagement from "./components/InventoryManagement"
import StockTracking from "./components/StockTracking"
import Reports from "./components/Reports"
import AlertsManagement from "./components/AlertsManagement"

function App() {
  const [currentPage, setCurrentPage] = useState("login")
  const [user, setUser] = useState(null)
  const [inventory, setInventory] = useState([])
  const [transactions, setTransactions] = useState([])
  const [alerts, setAlerts] = useState([])

  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser")
    const savedInventory = localStorage.getItem("inventory")
    const savedTransactions = localStorage.getItem("transactions")
    const savedAlerts = localStorage.getItem("alerts")

    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setCurrentPage("dashboard")
    }
    if (savedInventory) setInventory(JSON.parse(savedInventory))
    if (savedTransactions) setTransactions(JSON.parse(savedTransactions))
    if (savedAlerts) setAlerts(JSON.parse(savedAlerts))
  }, [])

  useEffect(() => {
    localStorage.setItem("inventory", JSON.stringify(inventory))
    checkLowStockAlerts()
  }, [inventory])

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions))
  }, [transactions])

  useEffect(() => {
    localStorage.setItem("alerts", JSON.stringify(alerts))
  }, [alerts])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem("currentUser", JSON.stringify(userData))
    setCurrentPage("dashboard")
  }

  const handleRegister = (userData) => {
    const users = JSON.parse(localStorage.getItem("users")) || []
    users.push(userData)
    localStorage.setItem("users", JSON.stringify(users))
    setCurrentPage("login")
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem("currentUser")
    setCurrentPage("login")
  }

  const handleAddProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    }
    setInventory([...inventory, newProduct])
  }

  const handleUpdateProduct = (id, updatedProduct) => {
    setInventory(inventory.map((item) => (item.id === id ? { ...item, ...updatedProduct } : item)))
  }

  const handleDeleteProduct = (id) => {
    setInventory(inventory.filter((item) => item.id !== id))
  }

  const handleStockIn = (transaction) => {
    const product = inventory.find((p) => p.id === transaction.productId)
    if (product) {
      const newQuantity = Number.parseInt(product.quantity) + Number.parseInt(transaction.quantity)
      handleUpdateProduct(transaction.productId, { quantity: newQuantity })
    }
    setTransactions([
      ...transactions,
      { ...transaction, id: Date.now(), type: "stock-in", date: new Date().toISOString() },
    ])
  }

  const handleStockOut = (transaction) => {
    const product = inventory.find((p) => p.id === transaction.productId)
    if (product) {
      const newQuantity = Number.parseInt(product.quantity) - Number.parseInt(transaction.quantity)
      if (newQuantity >= 0) {
        handleUpdateProduct(transaction.productId, { quantity: newQuantity })
        setTransactions([
          ...transactions,
          { ...transaction, id: Date.now(), type: "stock-out", date: new Date().toISOString() },
        ])
      } else {
        alert("Insufficient stock!")
      }
    }
  }

  const checkLowStockAlerts = () => {
    const threshold = 2 // changed threshold from 10 to 2 items
    const lowStockItems = inventory.filter((item) => Number.parseInt(item.quantity) < threshold)
    lowStockItems.forEach((item) => {
      const existingAlert = alerts.find((a) => a.productId === item.id && !a.resolved)
      if (!existingAlert) {
        const newAlert = {
          id: Date.now(),
          productId: item.id,
          productName: item.name,
          currentQuantity: item.quantity,
          threshold: threshold,
          createdAt: new Date().toISOString(),
          resolved: false,
        }
        setAlerts((prev) => [...prev, newAlert])
      }
    })
  }

  const handleResolveAlert = (alertId) => {
    setAlerts(alerts.map((alert) => (alert.id === alertId ? { ...alert, resolved: true } : alert)))
  }

  return (
    <div className="app">
      {user ? (
        <>
          <nav className="navbar">
            <div className="navbar-brand">
              <h1>IMS - Inventory Management System</h1>
            </div>
            <ul className="nav-menu">
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    setCurrentPage("dashboard")
                  }}
                  className={currentPage === "dashboard" ? "active" : ""}
                >
                  Dashboard
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    setCurrentPage("inventory")
                  }}
                  className={currentPage === "inventory" ? "active" : ""}
                >
                  Inventory
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    setCurrentPage("stock-tracking")
                  }}
                  className={currentPage === "stock-tracking" ? "active" : ""}
                >
                  Stock Tracking
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    setCurrentPage("reports")
                  }}
                  className={currentPage === "reports" ? "active" : ""}
                >
                  Reports
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    setCurrentPage("alerts")
                  }}
                  className={currentPage === "alerts" ? "active" : ""}
                >
                  Alerts{" "}
                  {alerts.filter((a) => !a.resolved).length > 0 && `(${alerts.filter((a) => !a.resolved).length})`}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    handleLogout()
                  }}
                  className="logout"
                >
                  Logout
                </a>
              </li>
            </ul>
          </nav>

          <div className="main-content">
            {currentPage === "dashboard" && (
              <Dashboard inventory={inventory} transactions={transactions} alerts={alerts} />
            )}
            {currentPage === "inventory" && (
              <InventoryManagement
                inventory={inventory}
                onAddProduct={handleAddProduct}
                onUpdateProduct={handleUpdateProduct}
                onDeleteProduct={handleDeleteProduct}
              />
            )}
            {currentPage === "stock-tracking" && (
              <StockTracking inventory={inventory} onStockIn={handleStockIn} onStockOut={handleStockOut} />
            )}
            {currentPage === "reports" && <Reports inventory={inventory} transactions={transactions} />}
            {currentPage === "alerts" && <AlertsManagement alerts={alerts} onResolveAlert={handleResolveAlert} />}
          </div>
        </>
      ) : (
        <>
          {currentPage === "login" && (
            <Login onLogin={handleLogin} onSwitchToRegister={() => setCurrentPage("register")} />
          )}
          {currentPage === "register" && (
            <Register onRegister={handleRegister} onSwitchToLogin={() => setCurrentPage("login")} />
          )}
        </>
      )}
    </div>
  )
}

export default App
