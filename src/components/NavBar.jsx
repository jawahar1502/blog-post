import React from 'react';
import './NavBar.css';

export default function NavBar({ page, setPage }) {
  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => setPage('landing')}>
        ✦ Luminary
      </div>

      <div className="nav-links">
        {['Feed', 'Write', 'Dashboard', 'Notifications', 'Analytics'].map((p) => (
          <button
            key={p}
            className={`nav-link${page === p.toLowerCase() ? ' active' : ''}`}
            onClick={() => setPage(p.toLowerCase())}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="nav-actions">
        <button className="btn-ghost" onClick={() => setPage('auth')}>
          Sign in
        </button>
        <button className="btn-primary" onClick={() => setPage('auth')}>
          Get started
        </button>
      </div>
    </nav>
  );
}
