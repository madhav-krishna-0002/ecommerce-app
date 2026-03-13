import React, { createContext, useContext, useReducer, useEffect } from 'react';

const StoreContext = createContext();

const initialState = {
  cart: JSON.parse(localStorage.getItem('cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('wishlist')) || [],
  profile: JSON.parse(localStorage.getItem('profile')) || {
    name: 'Alex Johnson',
    email: 'alex@email.com',
    phone: '+1 234 567 8900',
    address: '123 Fashion Street, NY 10001',
    avatar: '',
  },
  page: 'home',
  selectedCategory: 'all',
  searchQuery: '',
  notification: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const exists = state.cart.find(i => i.id === action.payload.id && i.size === action.payload.size);
      if (exists) {
        return { ...state, cart: state.cart.map(i => i.id === action.payload.id && i.size === action.payload.size ? { ...i, qty: i.qty + 1 } : i) };
      }
      return { ...state, cart: [...state.cart, { ...action.payload, qty: 1 }] };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(i => !(i.id === action.payload.id && i.size === action.payload.size)) };
    case 'UPDATE_QTY':
      return { ...state, cart: state.cart.map(i => i.id === action.payload.id && i.size === action.payload.size ? { ...i, qty: action.payload.qty } : i).filter(i => i.qty > 0) };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'TOGGLE_WISHLIST': {
      const inWishlist = state.wishlist.find(i => i.id === action.payload.id);
      return { ...state, wishlist: inWishlist ? state.wishlist.filter(i => i.id !== action.payload.id) : [...state.wishlist, action.payload] };
    }
    case 'SET_PAGE':
      return { ...state, page: action.payload };
    case 'SET_CATEGORY':
      return { ...state, selectedCategory: action.payload };
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload };
    case 'UPDATE_PROFILE':
      return { ...state, profile: { ...state.profile, ...action.payload } };
    case 'SET_NOTIFICATION':
      return { ...state, notification: action.payload };
    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => { localStorage.setItem('cart', JSON.stringify(state.cart)); }, [state.cart]);
  useEffect(() => { localStorage.setItem('wishlist', JSON.stringify(state.wishlist)); }, [state.wishlist]);
  useEffect(() => { localStorage.setItem('profile', JSON.stringify(state.profile)); }, [state.profile]);

  useEffect(() => {
    if (state.notification) {
      const t = setTimeout(() => dispatch({ type: 'SET_NOTIFICATION', payload: null }), 2500);
      return () => clearTimeout(t);
    }
  }, [state.notification]);

  const addToCart = (product, size) => {
    dispatch({ type: 'ADD_TO_CART', payload: { ...product, size: size || product.sizes[0] } });
    dispatch({ type: 'SET_NOTIFICATION', payload: { msg: `${product.name} added to cart!`, type: 'cart' } });
  };

  const removeFromCart = (id, size) => dispatch({ type: 'REMOVE_FROM_CART', payload: { id, size } });
  const updateQty = (id, size, qty) => dispatch({ type: 'UPDATE_QTY', payload: { id, size, qty } });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const toggleWishlist = (product) => {
    const inWishlist = state.wishlist.find(i => i.id === product.id);
    dispatch({ type: 'TOGGLE_WISHLIST', payload: product });
    dispatch({ type: 'SET_NOTIFICATION', payload: { msg: inWishlist ? 'Removed from wishlist' : `${product.name} wishlisted!`, type: 'wish' } });
  };

  const isWishlisted = (id) => state.wishlist.some(i => i.id === id);
  const isInCart = (id) => state.cart.some(i => i.id === id);

  const cartTotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = state.cart.reduce((sum, i) => sum + i.qty, 0);

  const setPage = (page) => dispatch({ type: 'SET_PAGE', payload: page });
  const setCategory = (cat) => dispatch({ type: 'SET_CATEGORY', payload: cat });
  const setSearch = (q) => dispatch({ type: 'SET_SEARCH', payload: q });
  const updateProfile = (data) => dispatch({ type: 'UPDATE_PROFILE', payload: data });

  return (
    <StoreContext.Provider value={{
      ...state, addToCart, removeFromCart, updateQty, clearCart,
      toggleWishlist, isWishlisted, isInCart,
      cartTotal, cartCount, setPage, setCategory, setSearch, updateProfile,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
