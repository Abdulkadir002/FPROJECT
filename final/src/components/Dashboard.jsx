import "./Dashboard.css"

export default function Dashboard({ inventory, transactions, alerts }) {
  const totalProducts = inventory.length
  const totalValue = inventory.reduce((sum, item) => sum + item.quantity * item.price, 0)
  const lowStockItems = inventory.filter((item) => Number.parseInt(item.quantity) < 2).length
  const activeAlerts = alerts.filter((a) => !a.resolved).length

  const recentTransactions = transactions.slice(-5).reverse()
  const categoryCount = {}
  inventory.forEach((item) => {
    categoryCount[item.category] = (categoryCount[item.category] || 0) + 1
  })

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3>Total Products</h3>
            <p className="stat-value">{totalProducts}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Inventory Value</h3>
            <p className="stat-value">₦{totalValue.toFixed(2)}</p>
          </div>
        </div>
        <div className="stat-card alert-card">
          <div className="stat-icon">⚠️</div>
          <div className="stat-content">
            <h3>Low Stock Items</h3>
            <p className="stat-value">{lowStockItems}</p>
          </div>
        </div>
        <div className="stat-card alert-card">
          <div className="stat-icon">🔔</div>
          <div className="stat-content">
            <h3>Active Alerts</h3>
            <p className="stat-value">{activeAlerts}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="section">
          <h2>Category Breakdown</h2>
          <div className="category-list">
            {Object.entries(categoryCount).length > 0 ? (
              Object.entries(categoryCount).map(([category, count]) => (
                <div key={category} className="category-item">
                  <span className="category-name">{category}</span>
                  <span className="category-count">{count} items</span>
                </div>
              ))
            ) : (
              <p>No products yet</p>
            )}
          </div>
        </div>

        <div className="section">
          <h2>Recent Transactions</h2>
          {recentTransactions.length > 0 ? (
            <table className="transaction-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Product ID</th>
                  <th>Quantity</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((t) => (
                  <tr key={t.id} className={t.type === "stock-in" ? "in" : "out"}>
                    <td className="type-badge">{t.type === "stock-in" ? "IN" : "OUT"}</td>
                    <td>{t.productId}</td>
                    <td>{t.quantity}</td>
                    <td>{new Date(t.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No transactions yet</p>
          )}
        </div>
      </div>
    </div>
  )
}
