const r = require('express').Router();
const mongoose = require('mongoose');
const { rateLimit } = require('express-rate-limit');
const cloudinary = require('cloudinary').v2;
const { Site, Project, Message } = require('./models');
const { login, requireAuth } = require('./auth');
const upload = require('./upload');

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const limit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  skip: () => process.env.NODE_ENV === 'test',
});

r.get('/health', (_, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  const ok = dbReady || process.env.NODE_ENV === 'test';
  res.status(ok ? 200 : 503).json({
    ok,
    db: dbReady ? 'connected' : 'disconnected',
  });
});

r.post('/auth/login', limit, wrap(login));
r.post('/auth/logout', (_, res) => res.clearCookie('token').json({ ok: true }));
r.get('/auth/me', requireAuth, (_, res) => res.json({ ok: true }));

r.get('/site', wrap(async (_, res) => res.json((await Site.findOne()) || {})));
r.put('/site', requireAuth, wrap(async (req, res) => {
  const { _id, __v, ...body } = req.body || {};
  const doc = await Site.findOneAndUpdate({}, { $set: body }, { upsert: true, new: true });
  res.json(doc);
}));

r.get('/resume', wrap(async (_, res) => {
  const site = await Site.findOne();
  const url = site?.hero?.resumeUrl || site?.get?.('hero.resumeUrl');
  if (!url) return res.status(404).json({ error: 'No resume uploaded' });

  const match = String(url).match(
    /res\.cloudinary\.com\/[^/]+\/(image|raw)\/upload\/(?:v\d+\/)?(.+)\.([a-z0-9]+)(?:\?.*)?$/i
  );
  if (match) {
    const [, resourceType, publicId, ext] = match;
    const downloadUrl = cloudinary.utils.private_download_url(publicId, ext, {
      resource_type: resourceType,
      type: 'upload',
    });
    const upstream = await fetch(downloadUrl);
    if (!upstream.ok) return res.status(502).json({ error: 'Unable to fetch resume' });
    const buf = Buffer.from(await upstream.arrayBuffer());
    res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename="resume.${ext}"`);
    return res.send(buf);
  }

  if (/^https?:\/\//i.test(url)) return res.redirect(url);
  return res.status(400).json({ error: 'Invalid resume URL' });
}));

r.get('/projects', wrap(async (req, res) => {
  const q = { status: 'published' };
  if (req.query.category) q.category = req.query.category;
  if (req.query.featured) q.featured = true;
  res.json(await Project.find(q).sort('order').select('-blocks'));
}));

r.get('/projects/:slug', wrap(async (req, res) => {
  const p = await Project.findOne({ slug: req.params.slug, status: 'published' });
  p ? res.json(p) : res.status(404).json({ error: 'Not found' });
}));

r.use('/admin', requireAuth);
r.get('/admin/projects', wrap(async (_, res) => res.json(await Project.find().sort('order').select('-blocks'))));
r.put('/admin/projects/:id', wrap(async (req, res) => {
  const allowed = ['title', 'summary', 'cover', 'coverAlt', 'covers', 'category', 'tags', 'featured', 'order'];
  const body = {};
  for (const k of allowed) {
    if (req.body && req.body[k] !== undefined) body[k] = req.body[k];
  }
  const p = await Project.findByIdAndUpdate(req.params.id, { $set: body }, { new: true, runValidators: true }).select('-blocks');
  p ? res.json(p) : res.status(404).json({ error: 'Not found' });
}));

r.get('/admin/messages', wrap(async (_, res) => res.json(await Message.find().sort('-createdAt'))));
r.put('/admin/messages/:id', wrap(async (req, res) => {
  const m = await Message.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
  m ? res.json(m) : res.status(404).json({ error: 'Not found' });
}));
r.delete('/admin/messages/:id', wrap(async (req, res) => {
  const m = await Message.findByIdAndDelete(req.params.id);
  m ? res.json(m) : res.status(404).json({ error: 'Not found' });
}));

r.post('/contact', limit, wrap(async (req, res) => {
  if (req.body.website) return res.json({ ok: true }); // honeypot field
  const { name, email, body } = req.body || {};
  if (!name || !email || !body) return res.status(400).json({ error: 'Missing fields' });
  await Message.create({ name, email, body });
  res.json({ ok: true });
}));

r.post('/upload', requireAuth, upload);

module.exports = r;
