
import request from 'supertest';
import app from '../server.js';

let productId;
it('pick a product', async () => {
  const res = await request(app).get('/api/products');
  productId = res.body[0].id;
  expect(productId).toBeTruthy();
});

it('adds to cart and reads total', async () => {
  let res = await request(app).post('/api/cart').send({ productId, qty: 1 });
  expect([200,201]).toContain(res.status);
  res = await request(app).get('/api/cart');
  expect(res.status).toBe(200);
  expect(typeof res.body.total).toBe('number');
});
