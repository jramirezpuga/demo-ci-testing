// src/products.js
// Simulates a simple in-memory product store

const products = [
  { id: 1, name: 'Laptop', price: 999.99, stock: 10 },
  { id: 2, name: 'Mouse', price: 29.99, stock: 50 },
  { id: 3, name: 'Keyboard', price: 79.99, stock: 30 },
];

let nextId = 4;

function getAll() {
  return [...products];
}

function getById(id) {
  return products.find((p) => p.id === id) || null;
}

function create(data) {
  if (!data.name || typeof data.price !== 'number' || data.price <= 0) {
    throw new Error('Invalid product data: name and positive price are required');
  }
  const product = {
    id: nextId++,
    name: data.name,
    price: data.price,
    stock: data.stock || 0,
  };
  products.push(product);
  return product;
}

function reset() {
  products.length = 0;
  products.push(
    { id: 1, name: 'Laptop', price: 999.99, stock: 10 },
    { id: 2, name: 'Mouse', price: 29.99, stock: 50 },
    { id: 3, name: 'Keyboard', price: 79.99, stock: 30 }
  );
  nextId = 4;
}

module.exports = { getAll, getById, create, reset };
