
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const axios = require('axios');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3001;
const JWT_SECRET = 'paperpilot_secret_key_123';
const UPLOAD_DIR = path.join(__dirname, 'uploads');

if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR);

app.use(cors());
app.use(express.json());

// In-memory store (Replace with SQLite/DB in production)
const filesDb = {};

const storage = multer.diskStorage({
  destination: UPLOAD_DIR,
  filename: (req, file, cb) => {
    const id = uuidv4();
    cb(null, `${id}-${file.originalname}`);
  }
});
const upload = multer({ storage });

// File Upload
app.post('/api/files/upload', upload.single('file'), (req, res) => {
  const id = req.file.filename.split('-')[0];
  const fileInfo = {
    id,
    name: req.file.originalname,
    filename: req.file.filename,
    version: 1,
    key: `doc-${id}-v1`,
    createdAt: new Date()
  };
  filesDb[id] = fileInfo;
  res.json(fileInfo);
});

// List Files
app.get('/api/files', (req, res) => {
  res.json(Object.values(filesDb).sort((a, b) => b.createdAt - a.createdAt));
});

// Download File (OnlyOffice calls this)
app.get('/api/files/:id/download', (req, res) => {
  const file = filesDb[req.params.id];
  if (!file) return res.status(404).send('Not found');
  res.download(path.join(UPLOAD_DIR, file.filename));
});

// Get OnlyOffice Config
app.get('/api/files/:id/onlyoffice-config', (req, res) => {
  const file = filesDb[req.params.id];
  if (!file) return res.status(404).json({ error: 'File not found' });

  const payload = {
    document: {
      fileType: "docx",
      key: file.key,
      title: file.name,
      url: `http://host.docker.internal:${PORT}/api/files/${file.id}/download`,
    },
    documentType: "word",
    editorConfig: {
      callbackUrl: `http://host.docker.internal:${PORT}/api/onlyoffice/callback/${file.id}`,
      user: { id: "p-01", name: "PaperPilot User" },
      mode: "edit"
    }
  };

  const token = jwt.sign(payload, JWT_SECRET);
  res.json({ ...payload, token });
});

// OnlyOffice Save Callback
app.post('/api/onlyoffice/callback/:id', async (req, res) => {
  const { status, url } = req.body;
  const id = req.params.id;

  if (status === 2 || status === 6) { // Document ready for saving
    try {
      const response = await axios.get(url, { responseType: 'stream' });
      const file = filesDb[id];
      const nextVer = file.version + 1;
      const newFilename = `${id}-v${nextVer}.docx`;
      
      const writer = fs.createWriteStream(path.join(UPLOAD_DIR, newFilename));
      response.data.pipe(writer);

      writer.on('finish', () => {
        filesDb[id] = {
          ...file,
          filename: newFilename,
          version: nextVer,
          key: `doc-${id}-v${nextVer}`
        };
      });
    } catch (e) {
      console.error("Callback error", e);
    }
  }
  res.json({ error: 0 });
});

app.listen(PORT, () => console.log(`🚀 PaperPilot Backend active at http://localhost:${PORT}`));
