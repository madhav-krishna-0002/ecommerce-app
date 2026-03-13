import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const { page, setPage, cartCount, wishlist, searchQuery, setSearch } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const nav = (p) => { setPage(p); setMenuOpen(false); };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button className="logo" onClick={() => nav('home')}>LUXE</button>

        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          {['home', 'products', 'wishlist', 'cart', 'profile'].map((p) => (
            <button
              key={p}
              className={`nav-link ${page === p ? 'nav-active' : ''}`}
              onClick={() => nav(p)}
            >
              {p === 'cart' ? `Cart (${cartCount})` : p === 'wishlist' ? `Wishlist (${wishlist.length})` : p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </nav>

        <div className="nav-right">
          <div className="search-wrap">
            <input
              className="search-input"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => { setSearch(e.target.value); if (page !== 'products') setPage('products'); }}
            />
            <span className="search-icon">⌕</span>
          </div>
          <button className="nav-icon-btn" onClick={() => nav('cart')}>
            🛒 {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </button>
          <button className="nav-icon-btn" onClick={() => nav('wishlist')}>
            ♡ {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
          </button>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}
