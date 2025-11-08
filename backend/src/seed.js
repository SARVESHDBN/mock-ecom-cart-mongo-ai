
import axios from 'axios';
import Product from './models/Product.js';
import Cart from './models/Cart.js';

export async function seedIfNeeded() {
  const count = await Product.countDocuments();
  if (count > 0) return;

  let products = [];
  try {
    const { data } = await axios.get('https://fakestoreapi.com/products?limit=10', { timeout: 10000 });
    products = data.map((p, idx) => ({
      title: p.title,
      price: Number(p.price),
      image: p.image,
      brand: ['Nexora Basics','UrbanX','GlowUp','StreetLab'][idx % 4],
      sizes: ['S','M','L','XL'].slice(0, (idx % 4) + 1),
      qualityRating: 3 + (idx % 3),
      warrantyMonths: [0, 6, 12, 24][idx % 4],
      category: p.category,
      description: p.description
    }));
  } catch (e) {
    products = [
      { title: 'Urban Oversize Tee', price: 699, image: 'https://picsum.photos/id/100/600/600', brand: 'Nexora Basics', sizes: ['S','M','L','XL'], qualityRating: 4, warrantyMonths: 6, category: 'fashion', description: 'Soft cotton tee.' },
      { title: 'Cozy Diwali Hoodie', price: 1299, image: 'https://picsum.photos/id/101/600/600', brand: 'Nexora Warm', sizes: ['M','L','XL'], qualityRating: 5, warrantyMonths: 12, category: 'fashion', description: 'Festive hoodie.' }
    ];
  }
  await Product.insertMany(products);
  await Cart.create({ userId: 'demo-user', items: [] });
}
