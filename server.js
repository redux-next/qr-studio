import express from 'express';
import multer from 'multer';
import QRCode from 'qrcode';
import { v2 as cloudinary } from 'cloudinary';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

import path from 'node:path';
import fs from 'node:fs/promises';

import 'dotenv/config';

// ============================================================
// 01. Application Configuration
// ============================================================

const app = express();

const root = path.dirname(fileURLToPath(import.meta.url));
const uploadFolder = path.join(root, 'uploads');
const PORT = process.env.PORT || 3000;

await fs.mkdir(uploadFolder, { recursive: true });

// ============================================================
// 02. Cloudinary Configuration
// ============================================================

const cloudinaryConfigured = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET
);

if (cloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

// ============================================================
// 03. Multer Configuration
// ============================================================

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 20 * 1024 * 1024, // 20 MB
    files: 1,
  },
});

const IMAGE_EXTENSIONS = [
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.gif',
  '.avif',
];

// ============================================================
// 04. Global Middleware
// ============================================================

app.use(express.json({ limit: '16kb' }));

app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  next();
});

// ============================================================
// 05. File Upload API
// POST /api/upload
// ============================================================

app.post('/api/upload', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      error: 'Select a file',
    });
  }

  const name = path.basename(
    req.file.originalname.replace(/\\/g, '/')
  );

  const extension = path.extname(name).toLowerCase();

  const isImage =
    IMAGE_EXTENSIONS.includes(extension) &&
    req.file.mimetype.startsWith('image/');

  try {
    // --------------------------------------------------------
    // Image Upload — Cloudinary
    // --------------------------------------------------------

    if (isImage) {
      if (!cloudinaryConfigured) {
        return res.status(503).json({
          error: 'Configure Cloudinary credentials for image uploads.',
        });
      }

      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            resource_type: 'image',
            public_id: `qr-studio/${randomUUID()}`,
            overwrite: false,
          },
          (error, result) => {
            if (error) {
              return reject(error);
            }

            resolve(result);
          }
        );

        stream.end(req.file.buffer);
      });

      return res.json({
        url: result.secure_url,
        name,
        storage: 'cloudinary',
      });
    }

    // --------------------------------------------------------
    // Non-Image Upload — Local Storage
    // --------------------------------------------------------

    const id = randomUUID();

    const filePath = path.join(uploadFolder, `${id}.bin`);
    const metadataPath = path.join(uploadFolder, `${id}.json`);

    await fs.writeFile(filePath, req.file.buffer, {
      flag: 'wx',
    });

    await fs.writeFile(
      metadataPath,
      JSON.stringify({ name }),
      { flag: 'wx' }
    );

    return res.json({
      url: `/files/${id}`,
      name,
      storage: 'local',
    });
  } catch (error) {
    console.error('Upload failed:', error.message);

    return res.status(502).json({
      error: 'Upload failed. Check server configuration.',
    });
  }
});

// ============================================================
// 06. File Download API
// GET /files/:id
// ============================================================

app.get('/files/:id', async (req, res) => {
  const { id } = req.params;

  const uuidPattern =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

  if (!uuidPattern.test(id)) {
    return res.sendStatus(404);
  }

  try {
    const filePath = path.join(uploadFolder, `${id}.bin`);
    const metadataPath = path.join(uploadFolder, `${id}.json`);

    const metadata = JSON.parse(
      await fs.readFile(metadataPath, 'utf8')
    );

    res.type('application/octet-stream');

    return res.download(
      filePath,
      metadata.name,
      {
        headers: {
          'X-Content-Type-Options': 'nosniff',
        },
      },
      (error) => {
        if (error && !res.headersSent) {
          res.sendStatus(404);
        }
      }
    );
  } catch {
    return res.sendStatus(404);
  }
});

// ============================================================
// 07. QR Code Generation API
// POST /api/qr
// ============================================================

app.post('/api/qr', async (req, res) => {
  try {
    const { url, fg, bg, level } = req.body;

    // --------------------------------------------------------
    // URL Validation
    // --------------------------------------------------------

    if (
      typeof url !== 'string' ||
      url.length > 2000 ||
      !/^https?:\/\//i.test(url)
    ) {
      throw new Error('Enter a valid HTTP or HTTPS URL');
    }

    new URL(url);

    // --------------------------------------------------------
    // QR Customization Validation
    // --------------------------------------------------------

    const hexColorPattern = /^#[0-9a-f]{6}$/i;
    const validLevels = ['L', 'M', 'Q', 'H'];

    if (
      !hexColorPattern.test(fg) ||
      !hexColorPattern.test(bg) ||
      !validLevels.includes(level)
    ) {
      throw new Error('Invalid options');
    }

    // --------------------------------------------------------
    // QR Code Options
    // --------------------------------------------------------

    const options = {
      errorCorrectionLevel: level,
      margin: 4,
      width: 1024,

      color: {
        dark: fg,
        light: bg,
      },
    };

    // --------------------------------------------------------
    // Generate PNG and SVG
    // --------------------------------------------------------

    const png = await QRCode.toDataURL(url, options);

    const svg = await QRCode.toString(url, {
      ...options,
      type: 'svg',
    });

    return res.json({ png, svg });
  } catch (error) {
    return res.status(400).json({
      error: error.message,
    });
  }
});

// ============================================================
// 08. Static Frontend
// ============================================================

app.use(express.static(path.join(root, 'public')));

// ============================================================
// 09. Global Error Handler
// ============================================================

app.use((error, req, res, next) => {
  const message =
    error.code === 'LIMIT_FILE_SIZE'
      ? 'File exceeds 20 MB'
      : 'Upload request failed';

  return res.status(400).json({
    error: message,
  });
});

// ============================================================
// 10. Start Server
// ============================================================

app.listen(PORT, () => {
  console.log(`QR Studio running on http://localhost:${PORT}`);
});
