import { describe, it, expect, beforeAll, beforeEach, vi } from 'vitest';
import request from 'supertest';
import bcrypt from 'bcryptjs';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-jwt-secret';
process.env.CLOUDINARY_URL = 'cloudinary://test:test@test';

const models = require('./models');
const app = require('./index');

let db;

function makeQuery(rows) {
  let result = [...rows];
  const q = {
    sort(field) {
      const desc = field.startsWith('-');
      const key = desc ? field.slice(1) : field;
      result.sort((a, b) => {
        if (a[key] === b[key]) return 0;
        return (a[key] > b[key] ? 1 : -1) * (desc ? -1 : 1);
      });
      return q;
    },
    select(fields) {
      if (fields === '-blocks') {
        result = result.map(({ blocks, ...rest }) => rest);
      }
      return q;
    },
    then(resolve, reject) {
      return Promise.resolve(result).then(resolve, reject);
    },
  };
  return q;
}

beforeAll(async () => {
  const hash = await bcrypt.hash('secret123', 4);
  db = {
    users: [{ _id: 'u1', email: 'admin@example.com', hash }],
    sites: [{ _id: 's1', hero: { role: 'Data Analyst', headline: 'Initial' } }],
    projects: [],
    messages: [],
  };

  vi.spyOn(models.User, 'findOne').mockImplementation(async (q) =>
    db.users.find((u) => u.email === q.email) || null
  );

  vi.spyOn(models.Site, 'findOne').mockImplementation(async () => db.sites[0] || null);
  vi.spyOn(models.Site, 'findOneAndUpdate').mockImplementation(async (_q, update) => {
    const next = { ...(db.sites[0] || { _id: 's1' }), ...(update.$set || update) };
    db.sites[0] = next;
    return next;
  });

  vi.spyOn(models.Project, 'find').mockImplementation((q = {}) => {
    const filtered = db.projects.filter((p) => {
      if (q.status && p.status !== q.status) return false;
      if (q.category && p.category !== q.category) return false;
      if (q.featured !== undefined && p.featured !== q.featured) return false;
      return true;
    });
    return makeQuery(filtered);
  });
  vi.spyOn(models.Project, 'findOne').mockImplementation(async (q) =>
    db.projects.find((p) => Object.entries(q).every(([k, v]) => p[k] === v)) || null
  );
  vi.spyOn(models.Project, 'findById').mockImplementation(async (id) =>
    db.projects.find((p) => p._id === id) || null
  );
  vi.spyOn(models.Project, 'create').mockImplementation(async (data) => {
    const doc = { _id: `p${db.projects.length + 1}`, status: 'draft', featured: false, order: 0, ...data };
    db.projects.push(doc);
    return doc;
  });
  vi.spyOn(models.Project, 'findByIdAndUpdate').mockImplementation((id, data) => {
    const idx = db.projects.findIndex((p) => p._id === id);
    const updated = idx === -1 ? null : (db.projects[idx] = { ...db.projects[idx], ...(data.$set || data) });
    return {
      select(fields) {
        const clean = updated && fields === '-blocks' ? (({ blocks, ...rest }) => rest)(updated) : updated;
        return Promise.resolve(clean);
      },
      then(resolve, reject) {
        return Promise.resolve(updated).then(resolve, reject);
      },
    };
  });
  vi.spyOn(models.Project, 'findByIdAndDelete').mockImplementation(async (id) => {
    const idx = db.projects.findIndex((p) => p._id === id);
    if (idx === -1) return null;
    return db.projects.splice(idx, 1)[0];
  });

  vi.spyOn(models.Message, 'find').mockImplementation(() => makeQuery(db.messages));
  vi.spyOn(models.Message, 'create').mockImplementation(async (data) => {
    const doc = { _id: `m${db.messages.length + 1}`, read: false, createdAt: Date.now(), ...data };
    db.messages.push(doc);
    return doc;
  });
  vi.spyOn(models.Message, 'findByIdAndUpdate').mockImplementation(async (id, data) => {
    const idx = db.messages.findIndex((m) => m._id === id);
    if (idx === -1) return null;
    db.messages[idx] = { ...db.messages[idx], ...data };
    return db.messages[idx];
  });
  vi.spyOn(models.Message, 'findByIdAndDelete').mockImplementation(async (id) => {
    const idx = db.messages.findIndex((m) => m._id === id);
    if (idx === -1) return null;
    return db.messages.splice(idx, 1)[0];
  });
});

beforeEach(() => {
  db.projects = [
    {
      _id: 'p1',
      title: 'Churn Analysis',
      slug: 'churn-analysis',
      category: 'Python',
      status: 'published',
      featured: true,
      order: 2,
      blocks: [{ type: 'text', title: 'Overview', data: 'Details' }],
    },
    {
      _id: 'p2',
      title: 'Revenue Funnel',
      slug: 'revenue-funnel',
      category: 'SQL',
      status: 'published',
      featured: false,
      order: 1,
      blocks: [],
    },
    {
      _id: 'p3',
      title: 'Secret Draft',
      slug: 'secret-draft',
      category: 'SQL',
      status: 'draft',
      featured: true,
      order: 0,
      blocks: [],
    },
  ];
  db.messages = [];
});

describe('Phase 1 Backend API', () => {
  it('logs in with valid credentials, rejects invalid login, and guards /auth/me', async () => {
    const unauth = await request(app).get('/api/auth/me');
    expect(unauth.status).toBe(401);

    const bad = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@example.com', password: 'wrong' });
    expect(bad.status).toBe(401);

    const agent = request.agent(app);
    const ok = await agent
      .post('/api/auth/login')
      .send({ email: 'admin@example.com', password: 'secret123' });
    expect(ok.status).toBe(200);
    expect(ok.headers['set-cookie'][0]).toMatch(/token=/);
    expect(ok.headers['set-cookie'][0]).toMatch(/HttpOnly/);

    const me = await agent.get('/api/auth/me');
    expect(me.status).toBe(200);
    expect(me.body).toEqual({ ok: true });

    await agent.post('/api/auth/logout');
    const afterLogout = await agent.get('/api/auth/me');
    expect(afterLogout.status).toBe(401);
  });

  it('allows public GET /api/site and requires auth for PUT /api/site', async () => {
    const pub = await request(app).get('/api/site');
    expect(pub.status).toBe(200);
    expect(pub.body.hero.role).toBe('Data Analyst');

    const unauthPut = await request(app).put('/api/site').send({ hero: { headline: 'Hack' } });
    expect(unauthPut.status).toBe(401);

    const agent = request.agent(app);
    await agent.post('/api/auth/login').send({ email: 'admin@example.com', password: 'secret123' });

    const authedPut = await agent
      .put('/api/site')
      .send({ _id: 's1', hero: { role: 'Data Analyst', headline: 'Updated' } });
    expect(authedPut.status).toBe(200);
    expect(authedPut.body.hero.headline).toBe('Updated');

    const noResume = await request(app).get('/api/resume');
    expect(noResume.status).toBe(404);
  });

  it('excludes draft projects and blocks from /api/projects, and filters properly', async () => {
    const res = await request(app).get('/api/projects');
    expect(res.status).toBe(200);
    expect(res.body.map((p) => p.slug)).toEqual(['revenue-funnel', 'churn-analysis']);
    expect(res.body[0].blocks).toBeUndefined();

    const feat = await request(app).get('/api/projects?featured=1');
    expect(feat.body.map((p) => p.slug)).toEqual(['churn-analysis']);

    const cat = await request(app).get('/api/projects?category=SQL');
    expect(cat.body.map((p) => p.slug)).toEqual(['revenue-funnel']);

    const draftSlug = await request(app).get('/api/projects/secret-draft');
    expect(draftSlug.status).toBe(404);

    const pubSlug = await request(app).get('/api/projects/churn-analysis');
    expect(pubSlug.status).toBe(200);
    expect(pubSlug.body.blocks).toHaveLength(1);
  });

  it('restricts admin project routes to card UI fields and protects upload endpoint', async () => {
    expect((await request(app).get('/api/admin/projects')).status).toBe(401);
    expect((await request(app).post('/api/upload')).status).toBe(401);

    const agent = request.agent(app);
    await agent.post('/api/auth/login').send({ email: 'admin@example.com', password: 'secret123' });

    const adminProj = await agent.get('/api/admin/projects');
    expect(adminProj.status).toBe(200);
    expect(adminProj.body).toHaveLength(3);

    // Updating card fields works, while blocks/slug are ignored
    const updated = await agent.put('/api/admin/projects/p1').send({
      cover: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
      covers: [
        { url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', alt: 'Slide 1' },
        { url: 'https://res.cloudinary.com/demo/image/upload/sample2.jpg', alt: 'Slide 2' },
      ],
      summary: 'Updated card description',
      slug: 'hacked-slug',
      blocks: [{ type: 'text', data: 'hack' }],
    });
    expect(updated.status).toBe(200);
    expect(updated.body.summary).toBe('Updated card description');
    expect(updated.body.covers).toHaveLength(2);
    expect(updated.body.slug).toBe('churn-analysis');
    expect(db.projects[0].blocks).toHaveLength(1);

    // Create and delete remain disabled
    expect((await agent.post('/api/admin/projects').send({ title: 'New', slug: 'new' })).status).toBe(404);
    expect((await agent.delete('/api/admin/projects/p1')).status).toBe(404);

    const noFile = await agent.post('/api/upload');
    expect(noFile.status).toBe(400);
  });

  it('handles contact form, honeypot, and admin message actions', async () => {
    const bad = await request(app).post('/api/contact').send({ name: 'A' });
    expect(bad.status).toBe(400);

    const bot = await request(app)
      .post('/api/contact')
      .send({ name: 'Bot', email: 'b@b.com', body: 'spam', website: 'http://spam' });
    expect(bot.status).toBe(200);
    expect(db.messages).toHaveLength(0);

    const good = await request(app)
      .post('/api/contact')
      .send({ name: 'Jane', email: 'jane@example.com', body: 'Hello!' });
    expect(good.status).toBe(200);
    expect(db.messages).toHaveLength(1);

    const agent = request.agent(app);
    await agent.post('/api/auth/login').send({ email: 'admin@example.com', password: 'secret123' });

    const list = await agent.get('/api/admin/messages');
    expect(list.body).toHaveLength(1);
    expect(list.body[0].read).toBe(false);

    const read = await agent.put(`/api/admin/messages/${list.body[0]._id}`);
    expect(read.body.read).toBe(true);

    await agent.delete(`/api/admin/messages/${list.body[0]._id}`);
    expect(db.messages).toHaveLength(0);
  });

  it('sets helmet security headers, strict cookie flags, and sanitizes $ operators', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: { $ne: null }, password: 'secret123' });
    expect(res.status).toBe(401);
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['content-security-policy']).toBeTruthy();

    const ok = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@example.com', password: 'secret123' });
    expect(ok.headers['set-cookie'][0]).toMatch(/HttpOnly/);
    expect(ok.headers['set-cookie'][0]).toMatch(/SameSite=Strict/);
  });

  it('validates gallery and pipeline block types in Project schema', async () => {
    const doc = new models.Project({
      title: 'Test Dashboard',
      slug: 'test-dashboard',
      blocks: [
        { type: 'metrics', title: 'Scale & Validation', data: [{ value: '100K', label: 'Rows' }] },
        {
          type: 'gallery',
          title: 'Power BI Interactive Dashboard Suite',
          data: [{ url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', alt: 'Sales', caption: 'Page 1' }],
        },
        {
          type: 'pipeline',
          title: 'Data Engineering Pipeline Flow',
          data: [{ stage: 'Ingest', tech: 'Python', detail: 'Cleaned raw CSVs' }],
        },
      ],
    });
    await expect(doc.validate()).resolves.toBeUndefined();
  });

  it('returns 200 from /api/health', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true, db: 'disconnected' });
  });
});
