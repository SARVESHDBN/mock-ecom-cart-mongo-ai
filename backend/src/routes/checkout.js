
import { Router } from 'express';
import Cart from '../models/Cart.js';
import Order from '../models/Order.js';
const router = Router();

router.post('/', async (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email) return res.status(400).json({ error: 'name and email are required' });

  const cart = await Cart.findOne({ userId: req.userId }).populate('items.product').exec();
  if (!cart || cart.items.length === 0) return res.status(400).json({ error: 'Cart is empty' });

  const items = cart.items.map(ci => ({
    product: ci.product._id,
    qty: ci.qty,
    price: ci.product.price
  }));
  const total = items.reduce((s, it) => s + it.price * it.qty, 0);
  const order = await Order.create({ userId: req.userId, total, items });

  cart.items = []; await cart.save();

  res.json({ receipt: { orderId: order._id, name, email, total, timestamp: new Date().toISOString() } });
});

export default router;
