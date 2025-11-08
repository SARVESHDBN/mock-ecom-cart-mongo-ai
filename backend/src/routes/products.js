
import { Router } from 'express';
import Product from '../models/Product.js';
const router = Router();

router.get('/', async (req, res) => {
  const q = req.query.q?.trim();
  const filter = q ? { title: { $regex: q, $options: 'i' } } : {};
  const items = await Product.find(filter).limit(20).lean();
  res.json(items.map(p => ({
    id: p._id, title: p.title, price: p.price, image: p.image,
    brand: p.brand, sizes: p.sizes, qualityRating: p.qualityRating,
    warrantyMonths: p.warrantyMonths, category: p.category
  })));
});

export default router;
