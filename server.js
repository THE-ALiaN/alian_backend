const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

console.log('Loaded DB_PASSWORD length:', process.env.DB_PASSWORD?.length || 0);

const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '', // ← Now uses .env
  database: process.env.DB_NAME || 'alian_hub'
});

db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('✅ Database connected successfully.');
});

// Test Route
app.get('/', (req, res) => {
  res.json({ message: 'The ALiaNs Hub — API is live. 🇱🇰' });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});