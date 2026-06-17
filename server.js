const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fs = require('fs');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key';
const DB_PATH = process.env.DB_PATH || './data/db.json';

// Ensure data directory exists
if (!fs.existsSync('./data')) {
  fs.mkdirSync('./data');
}

// Initialize database
const initDB = () => {
  if (!fs.existsSync(DB_PATH)) {
    const initialData = {
      users: [],
      watchLater: []
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
  }
};

const readDB = () => {
  const data = fs.readFileSync(DB_PATH, 'utf8');
  return JSON.parse(data);
};

const writeDB = (data) => {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
};

initDB();

// Auth middleware
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Routes

// Sign up
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const db = readDB();

    // Check if user exists
    if (db.users.find(u => u.email === email || u.username === username)) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      password: hashedPassword
    };

    db.users.push(newUser);
    writeDB(db);

    const token = jwt.sign({ id: newUser.id }, JWT_SECRET);
    res.json({ token, user: { id: newUser.id, username, email } });
  } catch (err) {
    res.status(500).json({ message: 'Error signing up' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const db = readDB();

    const user = db.users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'User not found' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    const token = jwt.sign({ id: user.id }, JWT_SECRET);
    res.json({ token, user: { id: user.id, username: user.username, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: 'Error logging in' });
  }
});

// Get watch later list
app.get('/api/watchlater', verifyToken, (req, res) => {
  const db = readDB();
  const userWatchList = db.watchLater.filter(item => item.userId === req.userId);
  res.json(userWatchList);
});

// Add to watch later
app.post('/api/watchlater', verifyToken, (req, res) => {
  try {
    const { id, title, type, image } = req.body;
    const db = readDB();

    // Check if already in list
    if (db.watchLater.find(item => item.userId === req.userId && item.id === id)) {
      return res.status(400).json({ message: 'Already in watch later list' });
    }

    const watchItem = {
      userId: req.userId,
      id,
      title,
      type,
      image,
      addedAt: new Date()
    };

    db.watchLater.push(watchItem);
    writeDB(db);

    res.json({ message: 'Added to watch later', item: watchItem });
  } catch (err) {
    res.status(500).json({ message: 'Error adding to watch later' });
  }
});

// Remove from watch later
app.delete('/api/watchlater/:id', verifyToken, (req, res) => {
  try {
    const db = readDB();
    db.watchLater = db.watchLater.filter(item => !(item.userId === req.userId && item.id === req.params.id));
    writeDB(db);
    res.json({ message: 'Removed from watch later' });
  } catch (err) {
    res.status(500).json({ message: 'Error removing from watch later' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
