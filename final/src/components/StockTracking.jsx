"use client"

import { useState } from "react"
import "./StockTracking.css"

export default function StockTracking({ inventory, onStockIn, onStockOut }) {
  const [transactionType, setTransactionType] = useState("stock-in")
  const [formData, setFormData] = useState({
    productId: "",
    quantity: "",
    notes: "",
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.productId || !formData.quantity) {
      alert("Please select a product and enter quantity")
      return
    }

    if (Number.parseInt(formData.quantity) <= 0) {
      alert("Quantity must be greater than 0")
      return
    }

    const transaction = {
      productId: Number.parseInt(formData.productId),
      quantity: Number.parseInt(formData.quantity),
      notes: formData.notes,
    }

    if (transactionType === "stock-in") {
      onStockIn(transaction)
    } else {
      onStockOut(transaction)
    }

    setFormData({ productId: "", quantity: "", notes: "" })
    alert(`Stock ${transactionType === "stock-in" ? "In" : "Out"} recorded successfully!`)
  }

  const selectedProduct = inventory.find((p) => p.id === Number.parseInt(formData.productId))

  return (
    <div className="stock-tracking">
      <h1>Stock Tracking</h1>

      <div className="tracking-container">
        <div className="form-section">
          <div className="transaction-tabs">
            <button
              className={`tab ${transactionType === "stock-in" ? "active" : ""}`}
              onClick={() => setTransactionType("stock-in")}
            >
              📥 Stock In
            </button>
            <button
              className={`tab ${transactionType === "stock-out" ? "active" : ""}`}
              onClick={() => setTransactionType("stock-out")}
            >
              📤 Stock Out
            </button>
          </div>

          <form onSubmit={handleSubmit} className="transaction-form">
            <div className="form-group">
              <label>Select Product *</label>
              <select name="productId" value={formData.productId} onChange={handleInputChange} required>
                <option value="">Choose a product...</option>
                {inventory.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} (Current: {item.quantity})
                  </option>
                ))}
              </select>
            </div>

            {selectedProduct && (
              <div className="product-info">
                <h3>Product Details</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="label">Name:</span>
                    <span className="value">{selectedProduct.name}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Category:</span>
                    <span className="value">{selectedProduct.category}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Current Stock:</span>
                    <span className="value">{selectedProduct.quantity}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Price:</span>
                    <span className="value">₦{selectedProduct.price}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="form-group">
              <label>Quantity *</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="Enter quantity"
                min="1"
                required
              />
            </div>

            <div className="form-group">
              <label>Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Add any notes (optional)"
                rows="4"
              ></textarea>
            </div>

            <button type="submit" className="btn-submit">
              {transactionType === "stock-in" ? "Record Stock In" : "Record Stock Out"}
            </button>
          </form>
        </div>

        <div className="summary-section">
          <h2>Quick Summary</h2>
          <div className="summary-card">
            <h3>Current Stock Levels</h3>
            {inventory.length > 0 ? (
              <div className="stock-list">
                {inventory.slice(0, 10).map((item) => (
                  <div key={item.id} className={`stock-item ${Number.parseInt(item.quantity) < 2 ? "warning" : ""}`}>
                    <span className="item-name">{item.name}</span>
                    <span className="item-quantity">{item.quantity} units</span>
                  </div>
                ))}
                {inventory.length > 10 && <p className="more-items">...and {inventory.length - 10} more</p>}
              </div>
            ) : (
              <p>No products in inventory</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
