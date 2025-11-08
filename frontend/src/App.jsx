
import React, { useState } from 'react';
import ProductGrid from './components/ProductGrid.jsx';
import Cart from './components/Cart.jsx';
import Checkout from './components/Checkout.jsx';
import ReceiptModal from './components/ReceiptModal.jsx';
import { CartProvider } from './context/CartContext.jsx';
import ChatWidget from './components/ChatWidget.jsx';

export default function App() {
  const [receipt, setReceipt] = useState(null);
  return (
    <CartProvider>
      <div className="container">
        <header>
          <h2>Nexora — Mock E-Com Cart</h2>
        </header>
        <ProductGrid />
        <div className="space"></div>
        <Cart />
        <div className="space"></div>
        <Checkout onReceipt={setReceipt} />
        <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />
        <ChatWidget />
      </div>
    </CartProvider>
  );
}
