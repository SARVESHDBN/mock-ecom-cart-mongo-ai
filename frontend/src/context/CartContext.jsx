
import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../api';
const CartContext = createContext();
export function CartProvider({ children }) {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(false);
  async function refresh() { setLoading(true); const data = await api.getCart(); setCart(data); setLoading(false); }
  async function add(productId) { await api.addToCart(productId, 1); await refresh(); }
  async function remove(id) { await api.removeCartItem(id); await refresh(); }
  useEffect(() => { refresh(); }, []);
  return (<CartContext.Provider value={{ cart, add, remove, refresh, loading }}>{children}</CartContext.Provider>);
}
export const useCart = () => useContext(CartContext);
