import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import Navbar from './components/Navbar';
import Notification from './components/Notification';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import ProfilePage from './pages/ProfilePage';
import './App.css';

function AppContent() {
  const { page } = useStore();

  const pages = {
    home: <HomePage />,
    products: <ProductsPage />,
    cart: <CartPage />,
    wishlist: <WishlistPage />,
    profile: <ProfilePage />,
  };

  return (
    <div className="app">
      <Navbar />
      <Notification />
      <main className="main-content">
        {pages[page] || <HomePage />}
      </main>
      <footer className="footer">
        <p>© 2026 LUXE Store · All rights reserved</p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
