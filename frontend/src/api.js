
const api = {
  async getProducts(q='') {
    const res = await fetch('/api/products' + (q?`?q=${encodeURIComponent(q)}`:''));
    return res.json();
  },
  async getCart() { const res = await fetch('/api/cart'); return res.json(); },
  async addToCart(productId, qty = 1) {
    const res = await fetch('/api/cart', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ productId, qty }) });
    return res.json();
  },
  async removeCartItem(id) { const res = await fetch(`/api/cart/${id}`, { method:'DELETE' }); return res.json(); },
  async checkout(payload) {
    const res = await fetch('/api/checkout', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
    return res.json();
  },
  async assist(message) {
    const res = await fetch('/api/assist', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ message }) });
    return res.json();
  }
};
export default api;
