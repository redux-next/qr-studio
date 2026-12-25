<div align="center">

# ▦ QR Studio

### Generate. Customize. Share.

A full-stack QR code generation web application that transforms website links, images, documents, and files into customizable, shareable QR codes.

Built with Node.js, Express.js, Cloudinary, and the QRCode library.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_QR_Studio-6366F1?style=for-the-badge&logo=googlechrome&logoColor=white)](https://qr-studio-avnv.onrender.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-Framework-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-Image_Storage-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white)](https://cloudinary.com/)
[![Render](https://img.shields.io/badge/Deployed_on-Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://render.com/)

**[Live Demo](https://qr-studio-avnv.onrender.com/)** · **[Features](#features)** · **[Installation](#getting-started)** · **[API Reference](#api-reference)**

</div>

---

## Table of Contents

- [Overview](#overview)
- [Live Demo](#live-demo)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [How It Works](#how-it-works)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Usage](#usage)
- [QR Customization](#qr-customization)
- [API Reference](#api-reference)
- [File Storage Strategy](#file-storage-strategy)
- [Security Considerations](#security-considerations)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Acknowledgements](#acknowledgements)
- [Developer](#developer)

---

## Overview

**QR Studio** is a full-stack web application that simplifies QR code generation for websites and digital files.

Instead of generating only basic website QR codes, QR Studio also supports file uploads, allowing users to create QR codes that point to uploaded resources.

The application uses a hybrid storage architecture:

- **Cloudinary** for image uploads.
- **Local server storage** for PDFs, documents, and other files.
- **Node.js and Express.js** for backend processing and API endpoints.
- **QRCode** for generating high-resolution QR codes.

Users can customize foreground colors, background colors, and error correction levels before exporting their QR codes in PNG or SVG format.

---

## Live Demo

<div align="center">

### [Launch QR Studio](https://qr-studio-avnv.onrender.com/)

[![Open QR Studio](https://img.shields.io/badge/Open_Application-QR_Studio-6366F1?style=for-the-badge&logo=googlechrome&logoColor=white)](https://qr-studio-avnv.onrender.com/)

</div>

The live application allows users to:

- Generate QR codes for website URLs.
- Upload images and files up to 20 MB.
- Customize QR foreground and background colors.
- Select an error correction level.
- Preview generated QR codes.
- Download QR codes in PNG and SVG formats.

> The application is hosted on Render. Depending on the hosting plan and service state, the first request after inactivity may take longer to respond.

---

## Features

### QR Code Generation

- Generate QR codes from HTTP and HTTPS website URLs.
- Generate QR codes that link to uploaded files.
- Produce 1024-pixel PNG QR codes.
- Export scalable SVG QR codes.
- Generate QR codes dynamically through a backend API.
- Include a standard four-module quiet zone.

### File Uploads

- Upload images, PDFs, documents, and other files.
- Support files up to 20 MB.
- Automatically route recognized images to Cloudinary.
- Store non-image files on the server.
- Generate unique identifiers using UUIDs.
- Provide downloadable links for locally stored files.

### Image Storage

Supported image extensions include:

- JPG
- JPEG
- PNG
- WebP
- GIF
- AVIF

Recognized image uploads are sent to Cloudinary using its secure upload API.

### QR Customization

- Custom foreground color.
- Custom background color.
- Four error correction levels.
- QR code preview.
- PNG and SVG export.

### Backend Processing

- REST-style API endpoints.
- Multipart file upload handling.
- URL validation.
- File size restrictions.
- UUID-based file naming.
- Centralized error handling.
- Environment-based configuration.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | Web server and API routing |
| Multer | Multipart file uploads |
| QRCode | QR code generation |
| Cloudinary | Cloud image storage |
| Dotenv | Environment variable management |
| HTML | Frontend structure |
| CSS | Interface styling |
| JavaScript | Client-side interactions |
| Render | Application hosting |

---

## How It Works

### Website URL Workflow

1. Enter a valid website URL.
2. Select the foreground color.
3. Select the background color.
4. Choose an error correction level.
5. Click **Generate QR Code**.
6. The frontend sends a request to the QR generation API.
7. The backend validates the input.
8. The QRCode library generates PNG and SVG outputs.
9. The generated QR code is displayed in the preview.
10. Download the QR code in the preferred format.

### File Upload Workflow

1. Select a file from your device.
2. The frontend sends the file to the upload API.
3. Multer processes the multipart request.
4. The backend checks the file extension and MIME type.
5. Recognized images are uploaded to Cloudinary.
6. Other files are saved in the local uploads directory.
7. The backend returns the file URL.
8. The URL can be encoded into a QR code.

---

## System Architecture

```mermaid
flowchart TD
    A[User Browser] --> B[QR Studio Frontend]

    B --> C{Select Content}

    C -->|Website URL| D[URL Validation]
    C -->|Upload File| E[Upload API]

    E --> F[Multer]
    F --> G{Recognized Image?}

    G -->|Yes| H[Cloudinary]
    G -->|No| I[Local Uploads Directory]

    H --> J[Secure Image URL]
    I --> K[UUID Download URL]

    J --> L[QR Generation API]
    K --> L
    D --> L

    L --> M[QRCode Library]
    M --> N[PNG Output]
    M --> O[SVG Output]

    N --> P[QR Preview]
    O --> P

    P --> Q[Download QR Code]
```

---

## Project Structure

The recommended project structure is:

```text
qr-studio/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── uploads/
│   ├── <uuid>.bin
│   └── <uuid>.json
│
├── node_modules/
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

### Directory Responsibilities

| File / Directory | Description |
|---|---|
| `public/` | Frontend assets and user interface |
| `uploads/` | Locally stored non-image files |
| `server.js` | Express server and API logic |
| `.env` | Private environment configuration |
| `.env.example` | Environment variable template |
| `.gitignore` | Files excluded from Git tracking |
| `package.json` | Dependencies and npm scripts |
| `README.md` | Project documentation |

---

## Getting Started

### Prerequisites

Before running QR Studio locally, install:

- [Node.js](https://nodejs.org/) — a supported LTS version is recommended.
- npm — included with Node.js.
- [Git](https://git-scm.com/).
- A [Cloudinary account](https://cloudinary.com/) for image uploads.

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd qr-studio
```

Replace `<your-repository-url>` with your GitHub repository URL.

### 2. Install Dependencies

```bash
npm install
```

If you are setting up the project from scratch, install the required packages:

```bash
npm install express multer qrcode cloudinary dotenv
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
touch .env
```

Add your Cloudinary credentials:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

PORT=3000
```

### 4. Configure ES Modules

The backend uses JavaScript ES modules and top-level `await`.

Ensure your `package.json` contains:

```json
{
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "dev": "node --watch server.js"
  }
}
```

Merge these fields into your existing `package.json` without removing its dependencies.

### 5. Start the Application

For development:

```bash
npm run dev
```

For a standard production-style local start:

```bash
npm start
```

### 6. Open the Application

Visit:

```text
http://localhost:3000
```

Expected console output:

```text
QR Studio running on http://localhost:3000
```

The server automatically creates the `uploads/` directory if it does not already exist.

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `CLOUDINARY_CLOUD_NAME` | For image uploads | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | For image uploads | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | For image uploads | Cloudinary API secret |
| `PORT` | No | Server port, defaults to 3000 |

### Cloudinary Configuration

1. Create an account on [Cloudinary](https://cloudinary.com/).
2. Open the Cloudinary Console.
3. Locate your cloud name, API key, and API secret.
4. Add the credentials to your `.env` file.
5. Restart the application.

Without Cloudinary credentials, URL-based QR generation and local file uploads can still work, but recognized image uploads return a configuration error.

### Environment Template

Create `.env.example`:

```env
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

PORT=3000
```

### Git Ignore Configuration

Add the following to `.gitignore`:

```gitignore
# Dependencies
node_modules/

# Environment variables
.env
.env.*
!.env.example

# Uploaded files
uploads/

# Logs
*.log
npm-debug.log*

# Operating system files
.DS_Store
Thumbs.db

# Editor configuration
.vscode/
.idea/
```

**Never commit your Cloudinary API secret or `.env` file to GitHub.**

---

## Usage

### Generate a Website QR Code

1. Open QR Studio.
2. Enter a website URL, such as `https://example.com`.
3. Customize the QR colors.
4. Select an error correction level.
5. Click **Generate QR Code**.
6. Preview and download the result.

### Generate an Image QR Code

1. Select an image from your device.
2. Upload the image.
3. The backend stores the image on Cloudinary.
4. Generate a QR code using the returned image URL.
5. Download and share the QR code.

### Generate a Document QR Code

1. Select a PDF, DOCX, or another supported file.
2. Upload the file.
3. The backend stores the file locally.
4. A unique download URL is generated.
5. Generate a QR code pointing to the download URL.

### Download Formats

| Format | Best For |
|---|---|
| PNG | Social media, websites, digital documents |
| SVG | Printing, graphic design, scalable graphics |

---

## QR Customization

### Color Settings

QR Studio supports hexadecimal foreground and background colors.

Example configuration:

```json
{
  "fg": "#000000",
  "bg": "#FFFFFF",
  "level": "M"
}
```

For reliable scanning:

- Use a dark foreground and light background.
- Maintain strong contrast.
- Avoid similar foreground and background colors.
- Preserve the quiet zone around the QR code.
- Test the QR code using a phone before sharing or printing.

### Error Correction Levels

| Level | Approximate recovery capacity | Recommended use |
|---|---:|---|
| L | 7% | Clean digital environments |
| M | 15% | General-purpose QR codes |
| Q | 25% | Printed materials |
| H | 30% | Environments with greater risk of damage |

These percentages are approximate and refer to QR codeword recovery, not a guaranteed percentage of visible area that can be covered.

### Default Generation Parameters

```javascript
const options = {
  errorCorrectionLevel: 'M',
  margin: 4,
  width: 1024,

  color: {
    dark: '#000000',
    light: '#FFFFFF',
  },
};
```

---

## API Reference

### Endpoint Summary

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/upload` | Upload an image or file |
| `GET` | `/files/:id` | Download a locally stored file |
| `POST` | `/api/qr` | Generate PNG and SVG QR codes |

---

### Upload File

```http
POST /api/upload
```

Uploads a single file using `multipart/form-data`.

#### Request Parameters

| Field | Type | Required |
|---|---|---|
| `file` | File | Yes |

#### Constraints

- Maximum file size: 20 MB.
- Maximum files per request: 1.
- Cloudinary credentials are required for recognized image uploads.

#### Example Request

```bash
curl -X POST http://localhost:3000/api/upload \
  -F "file=@document.pdf"
```

#### Example Local Storage Response

```json
{
  "url": "/files/550e8400-e29b-41d4-a716-446655440000",
  "name": "document.pdf",
  "storage": "local"
}
```

#### Example Cloudinary Response

```json
{
  "url": "https://res.cloudinary.com/example/image/upload/example.png",
  "name": "image.png",
  "storage": "cloudinary"
}
```

The responses above are illustrative.

---

### Generate QR Code

```http
POST /api/qr
```

Generates a QR code in PNG and SVG formats.

#### Content Type

```http
Content-Type: application/json
```

#### Request Body

```json
{
  "url": "https://example.com",
  "fg": "#000000",
  "bg": "#FFFFFF",
  "level": "M"
}
```

#### Request Parameters

| Parameter | Type | Description |
|---|---|---|
| `url` | String | Valid HTTP or HTTPS URL |
| `fg` | String | Six-digit hexadecimal foreground color |
| `bg` | String | Six-digit hexadecimal background color |
| `level` | String | L, M, Q, or H |

#### Validation Rules

- URL must begin with HTTP or HTTPS.
- URL must be valid according to the URL parser.
- Maximum URL length is 2,000 characters.
- Colors must use six-digit hexadecimal notation.
- Error correction level must be `L`, `M`, `Q`, or `H`.

#### Example Request

```bash
curl -X POST http://localhost:3000/api/qr \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://example.com",
    "fg": "#000000",
    "bg": "#FFFFFF",
    "level": "M"
  }'
```

#### Example Response

```json
{
  "png": "data:image/png;base64,...",
  "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\">...</svg>"
}
```

The `png` property contains a Base64-encoded PNG data URL.

The `svg` property contains the generated SVG markup.

---

### Download Local File

```http
GET /files/:id
```

Downloads a locally stored file using its UUID.

#### Example Request

```bash
curl -L \
  "http://localhost:3000/files/550e8400-e29b-41d4-a716-446655440000" \
  -o document.pdf
```

Replace the example UUID with an actual uploaded file ID.

#### Response

The server returns the file as a downloadable attachment using its original filename.

#### Error Response

```http
404 Not Found
```

---

## HTTP Status Codes

| Status | Meaning |
|---|---|
| `200` | Request completed successfully |
| `400` | Invalid input or upload request |
| `404` | File not found or invalid file identifier |
| `502` | Upload processing failed |
| `503` | Cloudinary configuration unavailable for image uploads |

### Example Error Response

```json
{
  "error": "File exceeds 20 MB"
}
```

---

## File Storage Strategy

QR Studio uses a hybrid storage approach to separate image uploads from other files.

| File Type | Storage Location |
|---|---|
| JPG / JPEG | Cloudinary |
| PNG | Cloudinary |
| WebP | Cloudinary |
| GIF | Cloudinary |
| AVIF | Cloudinary |
| PDF | Local server |
| DOC / DOCX | Local server |
| TXT | Local server |
| ZIP | Local server |
| Other files | Local server |

Image routing depends on both the file extension and the supplied image MIME type.

### Cloudinary Storage

Recognized images are uploaded under a unique public ID:

```text
qr-studio/<uuid>
```

The backend requests secure URLs and disables overwriting existing assets.

### Local Storage

Non-image files are stored using UUID-based filenames.

```text
uploads/
├── 550e8400-e29b-41d4-a716-446655440000.bin
└── 550e8400-e29b-41d4-a716-446655440000.json
```

The `.bin` file contains the uploaded file data.

The `.json` file stores metadata:

```json
{
  "name": "document.pdf"
}
```

The upload directory is not exposed as a static public directory. Files are retrieved through the dedicated download endpoint.

### Storage Persistence

**Important:** Locally stored files require persistent server storage.

If the hosting environment uses an ephemeral filesystem, uploaded files may disappear after a restart, redeployment, or instance replacement.

A QR code can remain visually valid while its underlying file URL stops working.

For reliable long-term file sharing, configure persistent storage or migrate non-image files to an object storage service.

---

## Security Considerations

### Existing Protections

- Environment-based Cloudinary credentials.
- UUID-based file identifiers.
- File size limit of 20 MB.
- Single-file upload limit.
- JSON request body size limit.
- HTTP and HTTPS URL validation.
- Hexadecimal color validation.
- Restricted error correction levels.
- UUID format validation for downloads.
- `X-Content-Type-Options: nosniff` response header.
- Local files served through a download endpoint rather than a static directory.

### Recommended Production Improvements

Before operating the application as a public file-sharing service, consider adding:

- API rate limiting.
- Authentication and upload ownership.
- File content validation.
- Malware scanning.
- Upload expiration and automatic cleanup.
- Storage quotas.
- Abuse reporting.
- Persistent object storage.
- Structured application logging.
- Automated tests.
- Additional HTTP security headers.

> Uploaded files are accessible to anyone who possesses the corresponding URL. Do not upload passwords, private identity documents, confidential information, or sensitive personal files.

---

## Deployment

### Deploy on Render

The application is available at:

**https://qr-studio-avnv.onrender.com/**

To deploy your own instance:

### 1. Push the Project to GitHub

```bash
git add .
git commit -m "Prepare QR Studio for deployment"
git push origin main
```

Ensure `.env` and `uploads/` are excluded from Git.

### 2. Create a Render Web Service

Open the [Render Dashboard](https://dashboard.render.com/).

- Create a new Web Service.
- Connect your GitHub repository.
- Select the appropriate branch.
- Choose the Node.js runtime.

### 3. Configure Build Settings

**Build command:**

```bash
npm ci
```

Use `npm install` instead if the repository does not contain a compatible lockfile.

**Start command:**

```bash
npm start
```

### 4. Configure Environment Variables

Add the following variables in the Render service environment settings:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Render provides the service port through the `PORT` environment variable.

### 5. Deploy

Start the deployment and verify the service logs.

### 6. Verify the Application

Test the following:

- Homepage loads successfully.
- Website URL QR generation works.
- PNG export works.
- SVG export works.
- Cloudinary image uploads work.
- Local document uploads work.
- Generated file links open correctly.
- QR codes scan successfully.

### Persistent File Storage on Render

If using local file uploads, configure a persistent disk on an eligible Render service or migrate uploads to external object storage.

The backend's upload path must point to the persistent storage location.

---

## Troubleshooting

### Cloudinary Configuration Error

```json
{
  "error": "Configure Cloudinary credentials for image uploads."
}
```

Check that all three Cloudinary environment variables are configured and restart the server.

### File Exceeds 20 MB

```json
{
  "error": "File exceeds 20 MB"
}
```

Reduce the file size or adjust the configured Multer limit.

### Invalid URL

```json
{
  "error": "Enter a valid HTTP or HTTPS URL"
}
```

Use a complete URL:

```text
https://example.com
```

### Invalid QR Options

Verify that:

- Foreground color uses six hexadecimal digits.
- Background color uses six hexadecimal digits.
- Error correction level is L, M, Q, or H.

### ES Module Error

If Node.js reports that imports or top-level `await` are unsupported, ensure `package.json` contains:

```json
{
  "type": "module"
}
```

### Uploaded File Returns 404

Possible causes include:

- Incorrect file ID.
- File has been deleted.
- Server filesystem was reset.
- Application was redeployed without persistent storage.
- File metadata is missing.

### QR Code Does Not Scan

- Increase foreground and background contrast.
- Avoid overly long URLs.
- Preserve the quiet zone.
- Test at a larger display or print size.
- Try a different error correction level.
- Verify that the encoded URL is accessible.

---

## Roadmap

### Core Application

- [x] Website URL QR generation
- [x] File upload API
- [x] Cloudinary image integration
- [x] Local document storage
- [x] Custom QR foreground color
- [x] Custom QR background color
- [x] Error correction selection
- [x] PNG export
- [x] SVG export
- [x] Live deployment

### Future Enhancements

- [ ] Custom logo inside QR codes
- [ ] Gradient QR colors
- [ ] Custom QR shapes and patterns
- [ ] Wi-Fi QR codes
- [ ] Contact and vCard QR codes
- [ ] Email QR codes
- [ ] SMS QR codes
- [ ] Bulk QR generation
- [ ] QR code scanning
- [ ] User authentication
- [ ] QR generation history
- [ ] Dynamic QR codes
- [ ] Scan analytics
- [ ] File expiration
- [ ] Persistent cloud document storage
- [ ] Dark and light themes
- [ ] Progressive Web App support
- [ ] Public developer API
- [ ] Automated testing

---

## Contributing

Contributions, feature suggestions, and bug reports are welcome.

### Contribution Workflow

1. Fork the repository.
2. Clone your fork.
3. Create a feature branch.

```bash
git checkout -b feature/your-feature
```

4. Make your changes.
5. Commit your changes.

```bash
git add .
git commit -m "Add your feature"
```

6. Push the branch.

```bash
git push origin feature/your-feature
```

7. Open a Pull Request.

### Commit Message Convention

| Prefix | Purpose |
|---|---|
| `feat:` | New feature |
| `fix:` | Bug fix |
| `docs:` | Documentation |
| `refactor:` | Code restructuring |
| `style:` | Formatting and styling |
| `test:` | Testing improvements |
| `chore:` | Maintenance |

Example:

```bash
git commit -m "feat: add custom QR logo support"
```

---

## Acknowledgements

This project uses the following open-source packages and services:

- [Node.js](https://nodejs.org/) — JavaScript runtime.
- [Express.js](https://expressjs.com/) — Backend web framework.
- [Multer](https://github.com/expressjs/multer) — Multipart upload middleware.
- [QRCode](https://github.com/soldair/node-qrcode) — QR code generation.
- [Cloudinary](https://cloudinary.com/) — Cloud image storage and delivery.
- [Dotenv](https://github.com/motdotla/dotenv) — Environment configuration.
- [Render](https://render.com/) — Application hosting.
- [Shields.io](https://shields.io/) — README badges.

---

## Developer

<div align="center">

### Gyanam

**Full-Stack Developer · Android Developer · AI/ML Enthusiast**

Building modern web applications, backend systems, mobile applications, and creative technology projects.

[![GitHub](https://img.shields.io/badge/GitHub-redux--next-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/redux-next)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit_Website-6366F1?style=for-the-badge&logo=vercel&logoColor=white)](https://gyanamdev.vercel.app/)
[![Live Project](https://img.shields.io/badge/QR_Studio-Live_Demo-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://qr-studio-avnv.onrender.com/)

---

**QR Studio — Turn digital content into shareable QR codes.**

If you find this project useful, consider giving the repository a star.

</div>
