const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// ✅ Serve frontend (public folder)
app.use(express.static(path.join(__dirname, 'public')));

const productsPath = path.join(__dirname, 'products.json');

function readProducts() {
  return JSON.parse(fs.readFileSync(productsPath));
}

function writeProducts(data) {
  fs.writeFileSync(productsPath, JSON.stringify(data, null, 2));
}

// Get all products
app.get('/api/products', (req, res) => {
  const products = readProducts();
  res.json(products);
});

// Get products by category
app.get('/api/products/:category', (req, res) => {
  const category = req.params.category.toLowerCase();
  const products = readProducts().filter(
    p => p.category.toLowerCase() === category
  );
  res.json(products);
});

// Add new product (admin)
app.post('/api/products', (req, res) => {
  const products = readProducts();
  const newProduct = req.body;
  newProduct.id = products.length ? products[products.length - 1].id + 1 : 1;
  products.push(newProduct);
  writeProducts(products);
  res.status(201).json(newProduct);
});

// ✅ Fallback for SPA routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



