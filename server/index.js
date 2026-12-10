require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const sanitize = require('express-mongo-sanitize');

const app = express();
app.set('trust proxy', 1);
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        imgSrc: ["'self'", 'data:', 'https:'],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        frameSrc: ["'self'", 'https:'],
        connectSrc: ["'self'"],
      },
    },
  }),
  express.json({ limit: '1mb' }),
  cookieParser(),
  sanitize()
);

app.use('/api', require('./routes'));

app.use((err, req, res, next) => {
  if (err.code === 11000) return res.status(409).json({ error: 'Duplicate value' });
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ error: err.message });
  }
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ error: 'File too large (max 5 MB)' });
  }
  res.status(500).json({ error: 'Server error' });
});

const dist = path.join(__dirname, '../client/dist');
if (
  process.env.NODE_ENV !== 'development' &&
  process.env.NODE_ENV !== 'test' &&
  fs.existsSync(path.join(dist, 'index.html'))
) {
  app.use(express.static(dist));
  app.get('*', (_, res) => res.sendFile(path.join(dist, 'index.html')));
}

if (require.main === module) {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      app.listen(process.env.PORT || 5000, () => console.log('API up'));
    })
    .catch((err) => {
      console.error('MongoDB connection error:', err.message);
      process.exit(1);
    });
}

module.exports = app;
