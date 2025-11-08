
import React from 'react';
import { useCart } from '../context/CartContext.jsx';

export default function Cart() {
  const { cart, remove, loading } = useCart();
  if (loading) return <p>Loading cart…</p>;

  return (
    <div className="card">
      <h3>Cart</h3>
      {cart.items.length === 0 ? <p>No items yet.</p> : (
        <table>
          <thead><tr><th>Item</th><th className="right">Qty</th><th className="right">Price</th><th className="right">Line Total</th><th></th></tr></thead>
          <tbody>
            {cart.items.map(it => (
              <tr key={it.id}>
                <td>{it.name}</td>
                <td className="right">{it.qty}</td>
                <td className="right">₹ {it.price.toFixed(2)}</td>
                <td className="right">₹ {it.lineTotal.toFixed(2)}</td>
                <td><button className="btn" onClick={() => remove(it.id)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr><td colSpan="3" className="right"><strong>Total</strong></td><td className="right"><strong>₹ {cart.total.toFixed(2)}</strong></td><td></td></tr></tfoot>
        </table>
      )}
    </div>
  );
}
