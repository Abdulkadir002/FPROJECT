"use client"

import { useState } from "react"
import "./InventoryManagement.css"

export default function InventoryManagement({ inventory, onAddProduct, onUpdateProduct, onDeleteProduct }) {
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    quantity: "",
    price: "",
    purchasePrice: "",
    supplier: "",
    description: "",
  })
  const [searchTerm, setSearchTerm] = useState("")

  const filteredInventory = inventory.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.name || !formData.category || !formData.quantity || !formData.price || !formData.purchasePrice) {
      alert("Please fill in all required fields")
      return
    }

    if (editingId) {
      onUpdateProduct(editingId, formData)
      setEditingId(null)
    } else {
      onAddProduct(formData)
    }

    setFormData({
      name: "",
      category: "",
      quantity: "",
      price: "",
      purchasePrice: "",
      supplier: "",
      description: "",
    })
    setShowForm(false)
  }

  const handleEdit = (item) => {
    setFormData(item)
    setEditingId(item.id)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this item?")) {
      onDeleteProduct(id)
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData({
      name: "",
      category: "",
      quantity: "",
      price: "",
      purchasePrice: "",
      supplier: "",
      description: "",
    })
  }

  return (
    <div className="inventory-management">
      <div className="inventory-header">
        <h1>Inventory Management</h1>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "+ Add New Product"}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Product Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter product name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Category *</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  placeholder="e.g., Electronics"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Quantity *</label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  placeholder="0"
                  required
                />
              </div>
              <div className="form-group">
                <label>Selling Price (₦) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Purchase Price (₦) *</label>
                <input
                  type="number"
                  name="purchasePrice"
                  value={formData.purchasePrice}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  required
                />
              </div>
              <div className="form-group">
                <label>Supplier</label>
                <input
                  type="text"
                  name="supplier"
                  value={formData.supplier}
                  onChange={handleInputChange}
                  placeholder="Supplier name"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Description</label>
                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Product description"
                />
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingId ? "Update" : "Add"} Product
              </button>
              <button type="button" className="btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="search-container">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="inventory-table-container">
        {filteredInventory.length > 0 ? (
          <table className="inventory-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Purchase Price (₦)</th>
                <th>Selling Price (₦)</th>
                <th>Total Value (₦)</th>
                <th>Supplier</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInventory.map((item) => (
                <tr key={item.id} className={Number.parseInt(item.quantity) < 2 ? "low-stock" : ""}>
                  <td>{item.id}</td>
                  <td className="name-cell">{item.name}</td>
                  <td>{item.category}</td>
                  <td className={Number.parseInt(item.quantity) < 2 ? "quantity-warning" : ""}>{item.quantity}</td>
                  <td>₦{Number.parseFloat(item.purchasePrice).toFixed(2)}</td>
                  <td>₦{Number.parseFloat(item.price).toFixed(2)}</td>
                  <td>₦{(item.quantity * item.price).toFixed(2)}</td>
                  <td>{item.supplier || "-"}</td>
                  <td className="actions-cell">
                    <button className="btn-edit" onClick={() => handleEdit(item)}>
                      Edit
                    </button>
                    <button className="btn-delete" onClick={() => handleDelete(item.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-data">No products found. Add your first product to get started.</p>
        )}
      </div>
    </div>
  )
}
