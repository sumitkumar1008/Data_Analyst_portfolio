const multer = require('multer');
const cloudinary = require('cloudinary').v2;

cloudinary.config();

module.exports = [
  multer({ storage: multer.memoryStorage(), limits: { fileSize: 5e6 } }).single('file'),
  (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    cloudinary.uploader
      .upload_stream({ resource_type: 'auto', folder: 'portfolio' }, (err, out) =>
        err ? res.status(500).json({ error: 'Upload failed' }) : res.json({ url: out.secure_url })
      )
      .end(req.file.buffer);
  },
];
