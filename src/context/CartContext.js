'use client';

import { createContext, useContext, useReducer, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const CartContext = createContext(null);

const calculateTotals = (items) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08; // 8% tax
  const shipping = subtotal > 100 ? 0 : 9.99; // Free shipping over $100
  const total = subtotal + tax + shipping;
  
  return { subtotal, tax, shipping, total };
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(item => item.skuId === action.payload.skuId);
      let newItems;
      
      if (existingItem) {
        newItems = state.items.map(item =>
          item.skuId === action.payload.skuId
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      } else {
        newItems = [...state.items, action.payload];
      }
      
      const totals = calculateTotals(newItems);
      return { ...state, items: newItems, ...totals, isOpen: true };
    }
    
    case 'REMOVE_ITEM': {
      const newItems = state.items.filter(item => item.id !== action.payload);
      const totals = calculateTotals(newItems);
      return { ...state, items: newItems, ...totals };
    }
    
    case 'UPDATE_QUANTITY': {
      const newItems = state.items.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: Math.max(0, action.payload.quantity) }
          : item
      ).filter(item => item.quantity > 0);
      
      const totals = calculateTotals(newItems);
      return { ...state, items: newItems, ...totals };
    }
    
    case 'CLEAR_CART':
      return { ...state, items: [], subtotal: 0, tax: 0, shipping: 0, total: 0 };
    
    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen };
    
    case 'OPEN_CART':
      return { ...state, isOpen: true };
    
    case 'CLOSE_CART':
      return { ...state, isOpen: false };
    
    case 'LOAD_CART': {
      const totals = calculateTotals(action.payload);
      return { ...state, items: action.payload, ...totals };
    }
    
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [storedCart, setStoredCart] = useLocalStorage('jordanonly-cart', []);
  
  const initialState = {
    items: [],
    subtotal: 0,
    tax: 0,
    shipping: 0,
    total: 0,
    isOpen: false,
  };
  
  const [state, dispatch] = useReducer(cartReducer, initialState);
  
  // Load cart from localStorage on mount
  useEffect(() => {
    if (storedCart.length > 0) {
      dispatch({ type: 'LOAD_CART', payload: storedCart });
    }
  }, [storedCart]);
  
  // Save cart to localStorage when it changes
  useEffect(() => {
    setStoredCart(state.items);
  }, [state.items, setStoredCart]);
  
  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};