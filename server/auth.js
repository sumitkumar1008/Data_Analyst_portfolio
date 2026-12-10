const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { User } = require('./models');

exports.login = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(401).json({ error: 'Invalid login' });
  const u = await User.findOne({ email: String(email).trim().toLowerCase() });
  if (!u || !(await bcrypt.compare(password, u.hash))) {
    return res.status(401).json({ error: 'Invalid login' });
  }
  const token = jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 6048e5,
  });
  res.json({ ok: true });
};

exports.requireAuth = (req, res, next) => {
  try {
    jwt.verify(req.cookies.token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Unauthorized' });
  }
};
