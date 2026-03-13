import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, isInCart } = useStore();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const wishlisted = isWishlisted(product.id);
  const inCart = isInCart(product.id);
  const discount = product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="product-card">
      <div className="product-img-wrap">
        <img src={product.image} alt={product.name} className="product-img" loading="lazy" />
        {product.badge && (
          <span className={`product-badge badge-${product.badge.toLowerCase().replace(' ', '-')}`}>
            {product.badge}
          </span>
        )}
        <button
          className={`wishlist-btn ${wishlisted ? 'wishlisted' : ''}`}
          onClick={() => toggleWishlist(product)}
          title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {wishlisted ? '♥' : '♡'}
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>

        <div className="product-rating">
          {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
          <span className="rating-count">({product.reviews})</span>
        </div>

        <div className="product-price-row">
          <span className="product-price">${product.price}</span>
          {discount && (
            <>
              <span className="product-original">${product.originalPrice}</span>
              <span className="product-discount">-{discount}%</span>
            </>
          )}
        </div>

        {product.sizes.length > 1 && (
          <div className="size-row">
            {product.sizes.map(s => (
              <button
                key={s}
                className={`size-btn ${selectedSize === s ? 'size-active' : ''}`}
                onClick={() => setSelectedSize(s)}
              >{s}</button>
            ))}
          </div>
        )}

        <button
          className={`add-cart-btn ${inCart ? 'in-cart' : ''}`}
          onClick={() => addToCart(product, selectedSize)}
        >
          {inCart ? '✓ Added to Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
