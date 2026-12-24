# QR Studio

Node.js 18+ QR generator. Links encode directly. Images (JPG, PNG, WebP, GIF, AVIF) upload to Cloudinary; all other files including PDFs and documents are stored in the local `uploads/` directory and served through a download route. Maximum upload size 20 MB. QR exports: PNG and SVG.

## Setup
```
npm install
cp .env.example .env
npm start
```
Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` in `.env` for image uploads. Open http://localhost:3000. Non-image uploads do not require Cloudinary.

## Scanning and deployment
Non-image QR codes point to `/files/<id>` on the same host used to generate the QR. A QR generated on localhost cannot be opened by another device. Generate on a publicly reachable HTTPS deployment (or use a reachable LAN address for local testing). Keep the same host and preserve the `uploads/` directory on persistent disk, with backups. Files download rather than open inline. Images use Cloudinary delivery URLs. Anyone with a link can access the file. Do not upload confidential data.

For public use, add authentication, rate limiting, quotas, malware scanning, retention/deletion controls and HTTPS. Cloudinary credentials must remain server-side. Ephemeral hosting may lose local files; use a persistent volume. Existing Cloudinary uploads are not migrated.
