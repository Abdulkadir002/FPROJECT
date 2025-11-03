"use client"

import { useState } from "react"
import "./Reports.css"

export default function Reports({ inventory, transactions }) {
  const [reportType, setReportType] = useState("inventory")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")

  const categories = [...new Set(inventory.map((item) => item.category))]

  const filterTransactions = () => {
    let filtered = transactions
    if (startDate) {
      filtered = filtered.filter((t) => new Date(t.date) >= new Date(startDate))
    }
    if (endDate) {
      filtered = filtered.filter((t) => new Date(t.date) <= new Date(endDate))
    }
    return filtered
  }

  const filteredTransactions = filterTransactions()

  const stockInTotal = filteredTransactions.filter((t) => t.type === "stock-in").reduce((sum, t) => sum + t.quantity, 0)

  const stockOutTotal = filteredTransactions
    .filter((t) => t.type === "stock-out")
    .reduce((sum, t) => sum + t.quantity, 0)

  const inventoryByCategory = () => {
    const report = {}
    let filteredItems = inventory
    if (selectedCategory) {
      filteredItems = filteredItems.filter((item) => item.category === selectedCategory)
    }

    filteredItems.forEach((item) => {
      if (!report[item.category]) {
        report[item.category] = {
          items: 0,
          totalValue: 0,
          quantity: 0,
        }
      }
      report[item.category].items += 1
      report[item.category].quantity += Number.parseInt(item.quantity)
      report[item.category].totalValue += item.quantity * item.price
    })
    return report
  }

  const generatePDF = () => {
    alert("PDF export functionality would be integrated with PDFKit library on backend")
  }

  const generateExcel = () => {
    alert("Excel export functionality would be integrated with ExcelJS library on backend")
  }

  const handleExport = (format) => {
    if (format === "pdf") {
      generatePDF()
    } else if (format === "excel") {
      generateExcel()
    }
  }

  return (
    <div className="reports">
      <h1>Reports & Analytics</h1>

      <div className="report-tabs">
        <button
          className={`tab ${reportType === "inventory" ? "active" : ""}`}
          onClick={() => setReportType("inventory")}
        >
          📊 Inventory Report
        </button>
        <button
          className={`tab ${reportType === "transactions" ? "active" : ""}`}
          onClick={() => setReportType("transactions")}
        >
          📈 Transaction Report
        </button>
      </div>

      <div className="report-controls">
        <div className="control-group">
          {reportType === "transactions" && (
            <>
              <div className="date-picker">
                <label>Start Date:</label>
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
              </div>
              <div className="date-picker">
                <label>End Date:</label>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
              </div>
            </>
          )}
          {reportType === "inventory" && (
            <div className="category-filter">
              <label>Filter by Category:</label>
              <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="export-buttons">
          <button className="btn-export btn-pdf" onClick={() => handleExport("pdf")}>
            📄 Export PDF
          </button>
          <button className="btn-export btn-excel" onClick={() => handleExport("excel")}>
            📊 Export Excel
          </button>
        </div>
      </div>

      <div className="report-content">
        {reportType === "inventory" ? (
          <div className="inventory-report">
            <h2>Inventory Report</h2>
            {Object.entries(inventoryByCategory()).length > 0 ? (
              <>
                <div className="report-stats">
                  {Object.entries(inventoryByCategory()).map(([category, data]) => (
                    <div key={category} className="stat-box">
                      <h3>{category}</h3>
                      <div className="stat-detail">
                        <span className="label">Items:</span>
                        <span className="value">{data.items}</span>
                      </div>
                      <div className="stat-detail">
                        <span className="label">Total Qty:</span>
                        <span className="value">{data.quantity}</span>
                      </div>
                      <div className="stat-detail">
                        <span className="label">Total Value:</span>
                        <span className="value">₦{data.totalValue.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <table className="report-table">
                  <thead>
                    <tr>
                      <th>Product Name</th>
                      <th>Category</th>
                      <th>Quantity</th>
                      <th>Unit Price</th>
                      <th>Total Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(selectedCategory
                      ? inventory.filter((item) => item.category === selectedCategory)
                      : inventory
                    ).map((item) => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>{item.category}</td>
                        <td>{item.quantity}</td>
                        <td>₦{Number.parseFloat(item.price).toFixed(2)}</td>
                        <td>₦{(item.quantity * item.price).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : (
              <p className="no-data">No inventory data to report</p>
            )}
          </div>
        ) : (
          <div className="transaction-report">
            <h2>Transaction Report</h2>
            {filteredTransactions.length > 0 ? (
              <>
                <div className="transaction-stats">
                  <div className="stat-box">
                    <h3>Total Stock In</h3>
                    <p className="stat-value">{stockInTotal} units</p>
                  </div>
                  <div className="stat-box">
                    <h3>Total Stock Out</h3>
                    <p className="stat-value">{stockOutTotal} units</p>
                  </div>
                  <div className="stat-box">
                    <h3>Net Change</h3>
                    <p className={`stat-value ${stockInTotal - stockOutTotal >= 0 ? "positive" : "negative"}`}>
                      {stockInTotal - stockOutTotal} units
                    </p>
                  </div>
                </div>

                <table className="report-table">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Product ID</th>
                      <th>Quantity</th>
                      <th>Date</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransactions.map((t) => (
                      <tr key={t.id} className={t.type === "stock-in" ? "in" : "out"}>
                        <td>
                          <span className="badge">{t.type === "stock-in" ? "IN" : "OUT"}</span>
                        </td>
                        <td>{t.productId}</td>
                        <td>{t.quantity}</td>
                        <td>{new Date(t.date).toLocaleString()}</td>
                        <td>{t.notes || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : (
              <p className="no-data">No transactions to report</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
