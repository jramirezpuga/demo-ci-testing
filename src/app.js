// src/app.js
const express = require('express');
const products = require('./products');

const app = express();
app.use(express.json());

// GET /health  — liveness check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// GET /products  — list all products
app.get('/products', (req, res) => {
  res.json(products.getAll());
});

// GET /products/:id  — get product by id
app.get('/products/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'ID must be a number' });
  }
  const product = products.getById(id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

// POST /products  — create a product
app.post('/products', (req, res) => {
  try {
    const product = products.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = app;
