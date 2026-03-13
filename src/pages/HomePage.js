import React from 'react';
import { useStore } from '../context/StoreContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const { setPage, setCategory } = useStore();

  const featured = products.filter(p => p.badge === 'Bestseller' || p.badge === 'New').slice(0, 4);

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">New Collection 2026</p>
          <h1 className="hero-title">Dress with<br /><em>Intention</em></h1>
          <p className="hero-sub">Curated pieces for the discerning wardrobe. Quality over quantity, always.</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => setPage('products')}>Shop Now</button>
            <button className="btn-outline" onClick={() => { setCategory('accessories'); setPage('products'); }}>Accessories</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-img-frame">
            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80" alt="hero" />
          </div>
          <div className="hero-float-card">
            <span>⭐ 4.9</span>
            <span>2k+ Reviews</span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories-grid">
          {[
            { name: 'Clothing', emoji: '👗', cat: 'clothing', img: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&q=80' },
            { name: 'Accessories', emoji: '👜', cat: 'accessories', img: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=300&q=80' },
            { name: 'Shoes', emoji: '👠', cat: 'shoes', img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&q=80' },
            { name: 'Jewelry', emoji: '💍', cat: 'jewelry', img: 'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=300&q=80' },
          ].map(c => (
            <button key={c.cat} className="cat-card" onClick={() => { setCategory(c.cat); setPage('products'); }}>
              <img src={c.img} alt={c.name} />
              <div className="cat-overlay">
                <span>{c.emoji}</span>
                <span>{c.name}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="featured-section">
        <div className="section-header">
          <h2 className="section-title">Featured Products</h2>
          <button className="see-all-btn" onClick={() => setPage('products')}>See All →</button>
        </div>
        <div className="products-grid">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Banner */}
      <section className="promo-banner">
        <div className="promo-content">
          <h2>Free Shipping on Orders Over $150</h2>
          <p>Use code <strong>LUXE2026</strong> for 10% off your first order</p>
          <button className="btn-primary" onClick={() => setPage('products')}>Shop Now</button>
        </div>
      </section>
    </div>
  );
}
