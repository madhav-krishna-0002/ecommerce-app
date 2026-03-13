import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function CartPage() {
  const { cart, removeFromCart, updateQty, cartTotal, clearCart, setPage } = useStore();
  const [ordered, setOrdered] = useState(false);

  const handleOrder = () => {
    clearCart();
    setOrdered(true);
  };

  if (ordered) return (
    <div className="order-success">
      <div className="success-icon">🎉</div>
      <h2>Order Placed Successfully!</h2>
      <p>Thank you for your purchase. You'll receive a confirmation email shortly.</p>
      <button className="btn-primary" onClick={() => { setOrdered(false); setPage('products'); }}>Continue Shopping</button>
    </div>
  );

  if (cart.length === 0) return (
    <div className="empty-page">
      <div className="empty-emoji">🛒</div>
      <h2>Your cart is empty</h2>
      <p>Looks like you haven't added anything yet.</p>
      <button className="btn-primary" onClick={() => setPage('products')}>Start Shopping</button>
    </div>
  );

  return (
    <div className="cart-page">
      <h1 className="page-title">Shopping Cart <span className="page-count">({cart.length} items)</span></h1>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={`${item.id}-${item.size}`} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <span className="cart-item-size">Size: {item.size}</span>
                <span className="cart-item-price">${item.price}</span>
              </div>
              <div className="cart-item-actions">
                <div className="qty-control">
                  <button onClick={() => updateQty(item.id, item.size, item.qty - 1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.size, item.qty + 1)}>+</button>
                </div>
                <span className="cart-item-total">${(item.price * item.qty).toFixed(2)}</span>
                <button className="remove-btn" onClick={() => removeFromCart(item.id, item.size)}>✕</button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{cartTotal > 150 ? 'Free' : '$9.99'}</span></div>
          <div className="summary-row"><span>Tax (8%)</span><span>${(cartTotal * 0.08).toFixed(2)}</span></div>
          <div className="summary-divider" />
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>${(cartTotal + (cartTotal > 150 ? 0 : 9.99) + cartTotal * 0.08).toFixed(2)}</span>
          </div>
          {cartTotal > 150 && <p className="free-ship-msg">🎉 You qualify for free shipping!</p>}
          <button className="btn-primary checkout-btn" onClick={handleOrder}>Place Order</button>
          <button className="btn-outline" onClick={() => setPage('products')}>Continue Shopping</button>
        </div>
      </div>
    </div>
  );
}
