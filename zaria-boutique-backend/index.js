import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { products } from './data/products.js';
import { categories } from './data/categories.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
  })
);

app.use(express.json());

// In-memory stores
const orders = [];
const contactMessages = [];
const newsletterSubscribers = [];

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'ZARIA BOUTIQUE API', timestamp: new Date().toISOString() });
});

// Get all categories
app.get('/api/categories', (req, res) => {
  res.json(categories);
});

// Get all products with optional filtering & sorting
app.get('/api/products', (req, res) => {
  const { category, size, search, sort } = req.query;
  let result = [...products];

  if (category && category !== 'All') {
    result = result.filter((p) => p.category === category);
  }

  if (size && size !== 'All') {
    result = result.filter((p) => p.sizes.includes(size));
  }

  if (search && search.trim()) {
    const q = search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  if (sort === 'price-asc') {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    result.sort((a, b) => b.price - a.price);
  } else if (sort === 'discount') {
    result.sort((a, b) => b.discount - a.discount);
  }

  res.json(result);
});

// Get single product by ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

// Create an order (Checkout)
app.post('/api/orders', (req, res) => {
  const { items, subtotal, shipping, total, customer } = req.body;
  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Cart items are required' });
  }

  const order = {
    id: `ZARIA-${Date.now().toString().slice(-6)}`,
    items,
    subtotal,
    shipping,
    total,
    customer: customer || { name: 'Guest' },
    createdAt: new Date().toISOString(),
  };

  orders.push(order);
  res.status(201).json({ message: 'Order placed successfully', order });
});

// Contact form submission
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }

  const entry = {
    id: `MSG-${Date.now()}`,
    name,
    email,
    subject: subject || 'General Inquiry',
    message,
    createdAt: new Date().toISOString(),
  };

  contactMessages.push(entry);
  res.status(201).json({ message: 'Message received by ZARIA BOUTIQUE', entry });
});

// Newsletter subscription
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  if (!newsletterSubscribers.includes(email)) {
    newsletterSubscribers.push(email);
  }
  res.status(201).json({ message: 'Subscribed to Zaria Circle' });
});

app.listen(PORT, () => {
  console.log(`ZARIA BOUTIQUE backend running on port ${PORT}`);
});
