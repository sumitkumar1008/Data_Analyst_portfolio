const { Schema, model } = require('mongoose');

const User = model('User', new Schema({
  email: { type: String, unique: true, required: true },
  hash: { type: String, required: true },
}));

// One document holds all site-wide content. strict:false keeps the code short;
// only the owner can write to it, and express-mongo-sanitize guards the input.
const Site = model('Site', new Schema({}, { strict: false }));

const block = new Schema({
  type: { type: String, enum: ['text', 'steps', 'metrics', 'image', 'gallery', 'pipeline', 'embed'], required: true },
  title: String,
  data: Schema.Types.Mixed, // text:string | steps:[string] | metrics:[{value,label}] | image:{url,alt} | gallery:[{url,alt,caption}] | pipeline:[{stage,tech,detail}] | embed:url
}, { _id: false });

const Project = model('Project', new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  summary: String,
  cover: String,
  coverAlt: String,
  covers: [{ _id: false, url: String, alt: String }],
  category: String,
  tags: [String],
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
  meta: { role: String, timeline: String, team: String },
  links: { live: String, repo: String },
  blocks: [block],
}, { timestamps: true }));

const Message = model('Message', new Schema({
  name: String,
  email: String,
  body: String,
  read: { type: Boolean, default: false },
}, { timestamps: true }));

module.exports = { User, Site, Project, Message };
