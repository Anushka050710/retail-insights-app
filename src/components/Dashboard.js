import React, { useState } from 'react';
import './Dashboard.css';

const Dashboard = ({ userRole, onLogout }) => {
  const [activeTab, setActiveTab] = useState('Dashboard');

  const navItems = [
    { id: 'Dashboard', label: 'Dashboard', active: true },
    { id: 'Inventory', label: 'Inventory', active: false },
    { id: 'Demand Forecast', label: 'Demand Forecast', active: false },
    { id: 'Recommendations', label: 'Recommendations', active: false }
  ];

  const keyMetrics = [
    {
      title: 'Current Stock Value',
      value: '₹120,000',
      type: 'currency'
    },
    {
      title: 'Forecasted Demand (7 days)',
      value: '250 units',
      type: 'units'
    },
    {
      title: 'Stockouts avoided this week',
      value: '5',
      type: 'number'
    },
    {
      title: 'Inventory turnover',
      value: '2.5x',
      type: 'multiplier'
    }
  ];

  const alerts = [
    {
      id: 1,
      type: 'warning',
      title: '12 items at risk of stockout',
      description: 'Take action now to prevent lost sales',
      actionText: 'View Details',
      actionType: 'primary'
    },
    {
      id: 2,
      type: 'success',
      title: 'Save ₹15,500 by reordering smartly',
      description: 'Your efficient reordering strategy is paying off',
      actionText: 'View Savings',
      actionType: 'secondary'
    }
  ];

  const handleFooterLinkClick = (linkType) => {
    // Handle footer link clicks
    console.log(`${linkType} clicked`);
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo-section">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="16" fill="#2196F3"/>
              <path d="M12 10h8v2h-8zM12 14h6v2h-6zM12 18h4v2h-4z" fill="white"/>
            </svg>
            <span className="app-name">Retail Insights</span>
          </div>
        </div>
        <nav className="dashboard-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="header-right">
          <div className="notification-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            <span className="notification-badge">1</span>
          </div>
          <div className="user-profile" onClick={onLogout}>
            <div className="user-avatar">
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face&auto=format" alt="User" />
            </div>
            <div className="user-badge">6</div>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <h1 className="page-title">Dashboard</h1>
          </div>

          <div className="alerts-section">
            {alerts.map((alert) => (
              <div key={alert.id} className={`alert alert-${alert.type}`}>
                <div className="alert-icon">
                  {alert.type === 'warning' ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                      <line x1="12" y1="9" x2="12" y2="13"/>
                      <line x1="12" y1="17" x2="12.01" y2="17"/>
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  )}
                </div>
                <div className="alert-content">
                  <h3 className="alert-title">{alert.title}</h3>
                  <p className="alert-description">{alert.description}</p>
                </div>
                <button className={`alert-action ${alert.actionType}`}>
                  {alert.actionText}
                </button>
              </div>
            ))}
          </div>

          <div className="metrics-section">
            <h2 className="section-title">Key Metrics</h2>
            <div className="metrics-grid">
              {keyMetrics.map((metric, index) => (
                <div key={index} className="metric-card">
                  <div className="metric-header">
                    <h3 className="metric-title">{metric.title}</h3>
                  </div>
                  <div className="metric-value">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="dashboard-footer">
        <div className="footer-links">
          <button 
            className="footer-link-btn"
            onClick={() => handleFooterLinkClick('Privacy Policy')}
          >
            Privacy Policy
          </button>
          <button 
            className="footer-link-btn"
            onClick={() => handleFooterLinkClick('Terms of Service')}
          >
            Terms of Service
          </button>
          <button 
            className="footer-link-btn"
            onClick={() => handleFooterLinkClick('Contact Us')}
          >
            Contact Us
          </button>
        </div>
        <div className="footer-copyright">
          © 2024 Retail Insights. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;