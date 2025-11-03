//"use client"

import "./AlertsManagement.css"

export default function AlertsManagement({ alerts, onResolveAlert }) {
  const activeAlerts = alerts.filter((a) => !a.resolved)
  const resolvedAlerts = alerts.filter((a) => a.resolved)

  return (
    <div className="alerts-management">
      <h1>Low Stock Alerts</h1>

      <div className="alerts-container">
        <div className="alerts-section">
          <h2>Active Alerts ({activeAlerts.length})</h2>
          {activeAlerts.length > 0 ? (
            <div className="alerts-list">
              {activeAlerts.map((alert) => (
                <div key={alert.id} className="alert-card active">
                  <div className="alert-icon">⚠️</div>
                  <div className="alert-content">
                    <h3>{alert.productName}</h3>
                    <p>
                      Current Quantity: <strong>{alert.currentQuantity}</strong> units
                    </p>
                    <p>
                      Alert Threshold: <strong>{alert.threshold}</strong> units
                    </p>
                    <p className="alert-date">Created: {new Date(alert.createdAt).toLocaleString()}</p>
                  </div>
                  <button className="btn-resolve" onClick={() => onResolveAlert(alert.id)}>
                    Resolve
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-alerts">
              <p>✓ No active alerts! All stock levels are healthy.</p>
            </div>
          )}
        </div>

        <div className="alerts-section">
          <h2>Resolved Alerts ({resolvedAlerts.length})</h2>
          {resolvedAlerts.length > 0 ? (
            <div className="alerts-list">
              {resolvedAlerts.slice(0, 10).map((alert) => (
                <div key={alert.id} className="alert-card resolved">
                  <div className="alert-icon">✓</div>
                  <div className="alert-content">
                    <h3>{alert.productName}</h3>
                    <p>
                      Previous Quantity: <strong>{alert.currentQuantity}</strong> units
                    </p>
                    <p className="alert-date">Resolved: {new Date(alert.createdAt).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-alerts">No resolved alerts yet</p>
          )}
        </div>
      </div>

      <div className="alert-settings">
        <h2>Alert Settings</h2>
        <div className="settings-card">
          <div className="setting-item">
            <label>Low Stock Threshold</label>
            <div className="setting-value">
              <span>Default: 10 units</span>
              <p className="description">Alert is triggered when product quantity falls below this value</p>
            </div>
          </div>
          <div className="setting-item">
            <label>Email Notifications</label>
            <div className="setting-value">
              <input type="checkbox" defaultChecked />
              <span>Send email alerts to admin</span>
              <p className="description">Backend feature: Alerts will be sent via Nodemailer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
