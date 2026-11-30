// tests/unit/products.test.js
const { getAll, getById, create, reset } = require('../../src/products');

beforeEach(() => reset());

describe('products.getAll()', () => {
  test('returns an array of products', () => {
    const result = getAll();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  test('each product has id, name, price and stock', () => {
    getAll().forEach((p) => {
      expect(p).toHaveProperty('id');
      expect(p).toHaveProperty('name');
      expect(p).toHaveProperty('price');
      expect(p).toHaveProperty('stock');
    });
  });
});

describe('products.getById()', () => {
  test('returns the correct product for a valid id', () => {
    const product = getById(1);
    expect(product).not.toBeNull();
    expect(product.name).toBe('Laptop');
  });

  test('returns null for a non-existent id', () => {
    expect(getById(999)).toBeNull();
  });
});

describe('products.create()', () => {
  test('creates a product with valid data', () => {
    const product = create({ name: 'Monitor', price: 299.99, stock: 5 });
    expect(product.id).toBeDefined();
    expect(product.name).toBe('Monitor');
    expect(product.price).toBe(299.99);
  });

  test('throws when name is missing', () => {
    expect(() => create({ price: 10 })).toThrow('Invalid product data');
  });

  test('throws when price is zero or negative', () => {
    expect(() => create({ name: 'Bad', price: 0 })).toThrow('Invalid product data');
    expect(() => create({ name: 'Bad', price: -5 })).toThrow('Invalid product data');
  });

  test('stock defaults to 0 when not provided', () => {
    const product = create({ name: 'Cable', price: 9.99 });
    expect(product.stock).toBe(0);
  });
});
