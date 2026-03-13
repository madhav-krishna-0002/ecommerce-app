import React from 'react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function WishlistPage() {
  const { wishlist, setPage } = useStore();

  if (wishlist.length === 0) return (
    <div className="empty-page">
      <div className="empty-emoji">♡</div>
      <h2>Your wishlist is empty</h2>
      <p>Save items you love and come back to them anytime.</p>
      <button className="btn-primary" onClick={() => setPage('products')}>Explore Products</button>
    </div>
  );

  return (
    <div className="wishlist-page">
      <h1 className="page-title">My Wishlist <span className="page-count">({wishlist.length} items)</span></h1>
      <div className="products-grid">
        {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
