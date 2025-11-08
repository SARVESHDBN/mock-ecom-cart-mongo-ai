
import React, { useEffect, useState } from 'react';
import api from '../api';
import { useCart } from '../context/CartContext.jsx';

export default function ProductGrid() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { add } = useCart();

  useEffect(() => { api.getProducts().then(d => { setProducts(d); setLoading(false); }); }, []);
  if (loading) return <p>Loading products…</p>;

  return (
    <div className="grid">
      {products.map(p => (
        <div key={p.id} className="card">
          <img src={p.image} alt={p.title} />
          <div className="space"></div>
          <div className="row" style={{justifyContent:'space-between'}}>
            <strong>{p.title}</strong>
            <span>₹ {p.price.toFixed(2)}</span>
          </div>
          <small>{p.brand} • {p.sizes?.join('/') || 'Free size'}</small>
          <div className="space"></div>
          <button className="btn" onClick={() => add(p.id)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
