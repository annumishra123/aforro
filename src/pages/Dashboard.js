import React from 'react';
import './Dashboard.css';

const stats = [
  {
    label: 'Total Revenue',
    value: '$84,280',
    change: '+12.5%',
    positive: true,
    icon: '💰',
    color: '#7c5cfc',
    bg: 'rgba(124,92,252,0.12)',
    sub: 'vs last month',
  },
  {
    label: 'Total Orders',
    value: '3,842',
    change: '+8.2%',
    positive: true,
    icon: '📦',
    color: '#22c55e',
    bg: 'rgba(34,197,94,0.12)',
    sub: 'vs last month',
  },
  {
    label: 'New Customers',
    value: '1,290',
    change: '-3.1%',
    positive: false,
    icon: '👥',
    color: '#f97316',
    bg: 'rgba(249,115,22,0.12)',
    sub: 'vs last month',
  },
  {
    label: 'Avg Order Value',
    value: '$219',
    change: '+5.4%',
    positive: true,
    icon: '📈',
    color: '#06b6d4',
    bg: 'rgba(6,182,212,0.12)',
    sub: 'vs last month',
  },
];

const recentOrders = [
  { id: '#ORD-001', customer: 'Alice Johnson', product: 'MacBook Pro 14"', amount: '$1,299', status: 'Completed', date: 'Apr 14' },
  { id: '#ORD-002', customer: 'Bob Smith', product: 'iPhone 15 Pro', amount: '$999', status: 'Processing', date: 'Apr 13' },
  { id: '#ORD-003', customer: 'Carol White', product: 'AirPods Pro', amount: '$249', status: 'Completed', date: 'Apr 13' },
  { id: '#ORD-004', customer: 'Dave Brown', product: 'iPad Air', amount: '$599', status: 'Cancelled', date: 'Apr 12' },
  { id: '#ORD-005', customer: 'Eve Davis', product: 'Apple Watch S9', amount: '$399', status: 'Processing', date: 'Apr 12' },
  { id: '#ORD-006', customer: 'Frank Wilson', product: 'Mac Mini M2', amount: '$699', status: 'Completed', date: 'Apr 11' },
];

const topProducts = [
  { name: 'MacBook Pro 14"', sales: 842, revenue: '$1.09M', share: 82 },
  { name: 'iPhone 15 Pro', sales: 1203, revenue: '$1.20M', share: 95 },
  { name: 'iPad Air', sales: 631, revenue: '$378K', share: 62 },
  { name: 'AirPods Pro', sales: 920, revenue: '$229K', share: 70 },
  { name: 'Apple Watch S9', sales: 476, revenue: '$190K', share: 47 },
];

const chartBars = [38, 55, 48, 72, 61, 84, 58, 76, 65, 88, 72, 95];
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const statusClass = (status) => {
  if (status === 'Completed') return 'status-completed';
  if (status === 'Processing') return 'status-processing';
  if (status === 'Cancelled') return 'status-cancelled';
  return '';
};

const Dashboard = () => {
  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dash-header">
        <div>
          <h1 className="dash-title">Sales Dashboard</h1>
          <p className="dash-subtitle">Welcome back, John 👋 Here's what's happening today.</p>
        </div>
        <div className="dash-header-right">
          <div className="date-badge">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
              <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2"/>
            </svg>
            April 2025
          </div>
          <button className="export-btn">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <polyline points="7,10 12,15 17,10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Export
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-top">
              <div className="stat-icon" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
              <span className={`stat-change ${s.positive ? 'positive' : 'negative'}`}>
                {s.positive ? '▲' : '▼'} {s.change}
              </span>
            </div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Chart + Top Products */}
      <div className="mid-grid">
        {/* Revenue Chart */}
        <div className="card chart-card">
          <div className="card-header">
            <div>
              <div className="card-title">Revenue Overview</div>
              <div className="card-subtitle">Monthly revenue for 2025</div>
            </div>
            <div className="chart-legend">
              <span className="legend-dot" style={{ background: '#7c5cfc' }} /> Revenue
            </div>
          </div>
          <div className="bar-chart">
            {chartBars.map((h, i) => (
              <div className="bar-col" key={i}>
                <div className="bar-wrap">
                  <div
                    className="bar"
                    style={{ height: `${h}%` }}
                    title={`$${(h * 900).toLocaleString()}`}
                  >
                    <div className="bar-tooltip">${(h * 900).toLocaleString()}</div>
                  </div>
                </div>
                <div className="bar-label">{months[i]}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="card top-products-card">
          <div className="card-header">
            <div>
              <div className="card-title">Top Products</div>
              <div className="card-subtitle">By revenue share</div>
            </div>
          </div>
          <div className="product-list">
            {topProducts.map((p, i) => (
              <div className="product-item" key={i}>
                <div className="product-rank">#{i + 1}</div>
                <div className="product-info">
                  <div className="product-name">{p.name}</div>
                  <div className="product-meta">{p.sales} sales · {p.revenue}</div>
                  <div className="product-bar">
                    <div className="product-bar-fill" style={{ width: `${p.share}%` }} />
                  </div>
                </div>
                <div className="product-share">{p.share}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="card orders-card">
        <div className="card-header">
          <div>
            <div className="card-title">Recent Orders</div>
            <div className="card-subtitle">Latest transactions across all channels</div>
          </div>
          <button className="view-all-btn">View All →</button>
        </div>
        <div className="table-wrapper">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order, i) => (
                <tr key={i}>
                  <td className="order-id">{order.id}</td>
                  <td>
                    <div className="customer-cell">
                      <div className="customer-avatar">{order.customer[0]}</div>
                      {order.customer}
                    </div>
                  </td>
                  <td className="product-cell">{order.product}</td>
                  <td className="amount-cell">{order.amount}</td>
                  <td>
                    <span className={`status-badge ${statusClass(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="date-cell">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
