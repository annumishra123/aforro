import React, { useState, useEffect, useMemo } from 'react';
import './UsersTable.css';

const UsersTable = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('none'); // 'none' | 'asc' | 'desc'
  const [selectedCity, setSelectedCity] = useState('All');

  // Fetch data
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch users.');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // All unique cities
  const cities = useMemo(() => {
    const all = users.map((u) => u.address.city);
    return ['All', ...Array.from(new Set(all)).sort()];
  }, [users]);

  // Filtered + Sorted users
  const processedUsers = useMemo(() => {
    let result = [...users];

    // Search by name or email
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (u) =>
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q)
      );
    }

    // Filter by city
    if (selectedCity !== 'All') {
      result = result.filter((u) => u.address.city === selectedCity);
    }

    // Sort by name
    if (sortOrder === 'asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOrder === 'desc') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [users, searchQuery, selectedCity, sortOrder]);

  const handleSortToggle = () => {
    setSortOrder((prev) => {
      if (prev === 'none') return 'asc';
      if (prev === 'asc') return 'desc';
      return 'none';
    });
  };

  const sortLabel = sortOrder === 'asc' ? 'A → Z' : sortOrder === 'desc' ? 'Z → A' : 'Sort: Name';

  const handleClearFilters = () => {
    setSearchQuery('');
    setSortOrder('none');
    setSelectedCity('All');
  };

  const hasFilters = searchQuery || sortOrder !== 'none' || selectedCity !== 'All';

  return (
    <div className="users-page">
      {/* Header */}
      <div className="users-header">
        <div>
          <h1 className="users-title">Users</h1>
          {/* <p className="users-subtitle">
            Fetched from{' '}
            <a
              // href="https://jsonplaceholder.typicode.com/users"
              target="_blank"
              rel="noreferrer"
              className="api-link"
            >
              jsonplaceholder.typicode.com
            </a>
          </p> */}
        </div>
        <div className="users-count-badge">
          {loading ? '...' : `${processedUsers.length} / ${users.length} users`}
        </div>
      </div>

      {/* Controls */}
      <div className="controls-bar">
        {/* Search */}
        <div className="search-box">
          <svg className="search-icon" width="16" height="16" fill="none" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
            <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search by name or email…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-search" onClick={() => setSearchQuery('')}>✕</button>
          )}
        </div>

        {/* City Filter */}
        <div className="select-wrapper">
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="2"/>
            <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2"/>
          </svg>
          <select
            className="city-select"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        {/* Sort Button */}
        <button
          className={`sort-btn ${sortOrder !== 'none' ? 'sort-active' : ''}`}
          onClick={handleSortToggle}
        >
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
            <path d="M3 6h18M6 12h12M10 18h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          {sortLabel}
        </button>

        {/* Clear Filters */}
        {hasFilters && (
          <button className="clear-btn" onClick={handleClearFilters}>
            Clear All
          </button>
        )}
      </div>

      {/* Table */}
      <div className="table-card">
        {loading && (
          <div className="state-box">
            <div className="spinner" />
            <p className="state-text">Fetching users…</p>
          </div>
        )}

        {error && !loading && (
          <div className="state-box error-box">
            <div className="error-icon">⚠️</div>
            <p className="state-text error-text">Error: {error}</p>
            <button
              className="retry-btn"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {processedUsers.length === 0 ? (
              <div className="state-box">
                <div className="empty-icon">🔍</div>
                <p className="state-text">No users match your filters.</p>
                <button className="clear-btn" onClick={handleClearFilters}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="table-wrapper">
                <table className="users-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>
                        <button className="th-sort-btn" onClick={handleSortToggle}>
                          Name
                          <span className="sort-arrows">
                            <span className={sortOrder === 'asc' ? 'arrow active' : 'arrow'}>↑</span>
                            <span className={sortOrder === 'desc' ? 'arrow active' : 'arrow'}>↓</span>
                          </span>
                        </button>
                      </th>
                      <th>Email</th>
                      <th>Company Name</th>
                      <th>City</th>
                    </tr>
                  </thead>
                  <tbody>
                    {processedUsers.map((user, i) => (
                      <tr key={user.id}>
                        <td className="row-num">{i + 1}</td>
                        <td>
                          <div className="user-name-cell">
                            <div
                              className="user-avatar-sm"
                              style={{ background: avatarColor(user.name) }}
                            >
                              {user.name.charAt(0).toUpperCase()}
                            </div>
                            <span className="user-full-name">{user.name}</span>
                          </div>
                        </td>
                        <td>
                          <a href={`mailto:${user.email}`} className="email-link">
                            {user.email}
                          </a>
                        </td>
                        <td className="company-cell">
                          <span className="company-badge">{user.company.name}</span>
                        </td>
                        <td>
                          <div className="city-cell">
                            <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
                              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="2"/>
                              <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2"/>
                            </svg>
                            {user.address.city}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer info */}
      {!loading && !error && processedUsers.length > 0 && (
        <div className="table-footer">
          Showing {processedUsers.length} of {users.length} users
          {hasFilters && ' (filtered)'}
        </div>
      )}
    </div>
  );
};

// Generate consistent avatar color based on name
const avatarColor = (name) => {
  const colors = [
    'linear-gradient(135deg, #7c5cfc, #5b3fd4)',
    'linear-gradient(135deg, #22c55e, #16a34a)',
    'linear-gradient(135deg, #f97316, #ea6c00)',
    'linear-gradient(135deg, #06b6d4, #0891b2)',
    'linear-gradient(135deg, #ec4899, #db2777)',
    'linear-gradient(135deg, #eab308, #ca8a04)',
  ];
  let sum = 0;
  for (let c of name) sum += c.charCodeAt(0);
  return colors[sum % colors.length];
};

export default UsersTable;
