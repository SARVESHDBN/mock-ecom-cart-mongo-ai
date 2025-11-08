
import React from 'react';
export default function ReceiptModal({ receipt, onClose }) {
  if (!receipt) return null;
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Receipt</h3>
        <p><strong>Order:</strong> {receipt.orderId}</p>
        <p><strong>Total:</strong> ₹ {receipt.total.toFixed(2)}</p>
        <p><strong>When:</strong> {new Date(receipt.timestamp).toLocaleString()}</p>
        <p><strong>Name:</strong> {receipt.name}</p>
        <p><strong>Email:</strong> {receipt.email}</p>
        <div className="space"></div>
        <button className="btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
