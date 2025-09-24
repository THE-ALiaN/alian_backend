const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Simple in-memory store (for now)
let users = {
  AL00000001: {
    user_id: "AL00000001",
    username: "FirstPlayer",
    alian_credits: 0,
    last_login: new Date().toISOString()
  }
};

// GET /api/user — get current credits
app.get('/api/user', (req, res) => {
  const userId = 'AL00000001';
  const user = users[userId];

  // Auto-create if not exists
  if (!user) {
    return res.status(500).json({ error: "User not found" });
  }

  res.json(user);
});

// POST /api/miner — add 5–10 credits
app.post('/api/miner', (req, res) => {
  const userId = 'AL00000001';
  const earned = Math.floor(Math.random() * 6) + 5; // 5–10

  users[userId].alian_credits += earned;

  res.json({ success: true, earned });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});