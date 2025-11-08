
import React, { useState } from 'react';
import api from '../api';

export default function Checkout({ onReceipt }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setSubmitting(true); setError('');
    try {
      const res = await api.checkout({ name, email });
      if (res?.receipt) onReceipt(res.receipt); else setError(res?.error || 'Checkout failed');
    } catch (err) { setError(err?.message || 'Network error'); }
    finally { setSubmitting(false); }
  }

  return (
    <div className="card">
      <h3>Checkout</h3>
      <form onSubmit={submit} className="row" style={{flexDirection:'column', alignItems:'flex-start'}}>
        <label>Name</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" required />
        <label>Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required type="email" />
        <div className="space"></div>
        <button className="btn" disabled={submitting}>{submitting ? 'Submitting…' : 'Place Order'}</button>
        {error && <p style={{color:'#f87171'}}>{error}</p>}
      </form>
    </div>
  );
}
