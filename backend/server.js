
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

import productsRouter from './src/routes/products.js';
import cartRouter from './src/routes/cart.js';
import checkoutRouter from './src/routes/checkout.js';
import assistRouter from './src/routes/assist.js';
import { seedIfNeeded } from './src/seed.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/mock_ecom';
mongoose.set('strictQuery', true);
await mongoose.connect(uri);

await seedIfNeeded();

app.use((req, _res, next) => { req.userId = 'demo-user'; next(); });

app.get('/api/health', (_req, res) => res.json({ ok: true, ts: new Date().toISOString() }));

app.use('/api/products', productsRouter);
app.use('/api/cart', cartRouter);
app.use('/api/checkout', checkoutRouter);
app.use('/api/assist', assistRouter);

app.use((err, _req, res, _next) => {
  console.error('Error:', err);
  res.status(500).json({ error: err?.message || 'Internal Server Error' });
});

app.listen(PORT, () => console.log(`Backend on http://localhost:${PORT}`));

export default app;
