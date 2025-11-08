
import { Router } from 'express';
import Cart from '../models/Cart.js';
const router = Router();

async function getCart(userId) {
  let cart = await Cart.findOne({ userId }).populate('items.product').exec();
  if (!cart) cart = await Cart.create({ userId, items: [] });
  return cart;
}

router.get('/', async (req, res) => {
  const cart = await getCart(req.userId);
  const items = cart.items.map(it => ({
    id: it._id,
    productId: it.product._id,
    name: it.product.title,
    price: it.product.price,
    qty: it.qty,
    image: it.product.image,
    lineTotal: it.product.price * it.qty
  }));
  const total = items.reduce((s, i) => s + i.lineTotal, 0);
  res.json({ items, total });
});

router.post('/', async (req, res) => {
  const { productId, qty } = req.body || {};
  if (!productId || !Number.isInteger(qty) || qty <= 0) return res.status(400).json({ error: 'Invalid payload' });
  const cart = await getCart(req.userId);
  const idx = cart.items.findIndex(i => i.product.toString() === productId);
  if (idx >= 0) cart.items[idx].qty += qty;
  else cart.items.push({ product: productId, qty });
  await cart.save();
  res.status(201).json({ ok: true });
});

router.delete('/:id', async (req, res) => {
  const cart = await getCart(req.userId);
  const before = cart.items.length;
  cart.items = cart.items.filter(i => i._id.toString() !== req.params.id);
  if (cart.items.length === before) return res.status(404).json({ error: 'Not found' });
  await cart.save();
  res.json({ ok: true });
});

export default router;
