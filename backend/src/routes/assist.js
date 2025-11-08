
import { Router } from 'express';
import Product from '../models/Product.js';
const router = Router();

router.post('/', async (req, res) => {
  const { message } = req.body || {};
  if (!message) return res.status(400).json({ error: 'message is required' });
  const msg = String(message).toLowerCase();

  const products = await Product.find().lean();
  const brands = [...new Set(products.map(p => p.brand).filter(Boolean))];
  const sizes = [...new Set(products.flatMap(p => p.sizes || []))].sort();
  const maxWarranty = Math.max(...products.map(p => p.warrantyMonths || 0));
  const avgQuality = (products.reduce((s,p)=> s + (p.qualityRating || 0), 0) / (products.length || 1)).toFixed(1);

  let answer = "I can help with sizes, brands, quality, and warranty.\n";
  if (msg.includes('size')) answer += `Available sizes: ${sizes.join(', ')}.\n`;
  if (msg.includes('brand') || msg.includes('company')) answer += `Brands we stock: ${brands.join(', ')}.\n`;
  if (msg.includes('quality')) answer += `Average quality rating across catalog: ${avgQuality}/5.\n`;
  if (msg.includes('warranty') || msg.includes('guarantee') || msg.includes('guarrenty'))
    answer += `Warranty ranges up to ${maxWarranty} months depending on product.\n`;

  const picks = products.filter(p => /hoodie|jogger|sneaker|tee/i.test(p.title)).slice(0,3);
  if (/(hoodie|jogger|sneaker|tee)/i.test(msg) && picks.length)
    answer += 'You might like: ' + picks.map(p => p.title).join(', ') + '.\n';

  if (answer.trim() === "I can help with sizes, brands, quality, and warranty.") {
    answer += " Ask me about sizes, brand options, warranty, or product suggestions.";
  }
  res.json({ reply: answer.trim() });
});

export default router;
