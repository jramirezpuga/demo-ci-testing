// tests/integration/api.test.js
const request = require('supertest');
const app = require('../../src/app');
const products = require('../../src/products');

beforeEach(() => products.reset());

describe('GET /health', () => {
  test('responds 200 with status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.timestamp).toBeDefined();
  });
});

describe('GET /products', () => {
  test('returns a list of products', async () => {
    const res = await request(app).get('/products');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
});

describe('GET /products/:id', () => {
  test('returns a product when id is valid', async () => {
    const res = await request(app).get('/products/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(1);
    expect(res.body.name).toBe('Laptop');
  });

  test('returns 404 for a non-existent product', async () => {
    const res = await request(app).get('/products/999');
    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBeDefined();
  });

  test('returns 400 when id is not a number', async () => {
    const res = await request(app).get('/products/abc');
    expect(res.statusCode).toBe(400);
  });
});

describe('POST /products', () => {
  test('creates a new product and returns 201', async () => {
    const payload = { name: 'Webcam', price: 59.99, stock: 20 };
    const res = await request(app).post('/products').send(payload);
    expect(res.statusCode).toBe(201);
    expect(res.body.id).toBeDefined();
    expect(res.body.name).toBe('Webcam');
  });

  test('returns 400 when payload is invalid', async () => {
    const res = await request(app).post('/products').send({ price: -1 });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBeDefined();
  });
});
