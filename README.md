# PDF Editor

A MERN-based PDF editor with a Node.js and Express backend for uploading, managing, and processing PDF documents.

## Current Status

The backend is implemented and the frontend is planned. The backend supports PDF storage, library operations, page editing, conversion, compression, merging, splitting, and watermarking.

## Features

### PDF Library

- Upload a PDF to Cloudinary and save its metadata in MongoDB.
- Retrieve all uploaded PDFs, with the newest PDFs returned first.
- Retrieve PDF metadata by MongoDB document ID.
- Rename a stored PDF.
- Delete a PDF from Cloudinary and MongoDB.

### PDF Processing

- Merge two or more PDF files.
- Split a PDF by a one-based page range.
- Rotate one page by 90, 180, or 270 degrees.
- Delete one page while preserving at least one page.
- Apply basic PDF object-stream compression.
- Convert all PDF pages into JPG images returned as a ZIP file.
- Convert JPG images into a PDF, with one image per page.
- Add a text watermark across every page.

## Technology Stack

### Backend

- Node.js
- Express.js
- MongoDB and Mongoose
- Multer
- Cloudinary
- PDF-lib
- PDF.js
- @napi-rs/canvas
- Sharp
- Archiver
- Helmet

### Frontend

The frontend is not yet included in this repository. Planned technologies include React, Vite, Tailwind CSS, React Router, Redux Toolkit, Axios, PDF.js, React Konva, and Lucide React.

## Project Structure

```text
PDF-Editor/
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── cloudinary.js
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── jpgToPDFController.js
│   │   │   ├── pdfCompressController.js
│   │   │   ├── pdfDeleteController.js
│   │   │   ├── pdfLibraryController.js
│   │   │   ├── pdfMergeController.js
│   │   │   ├── pdfRotateController.js
│   │   │   ├── pdfSplitController.js
│   │   │   ├── pdfToJpgController.js
│   │   │   ├── pdfUploadController.js
│   │   │   └── waterMarkController.js
│   │   ├── middlewares/
│   │   │   ├── deleteFromCloudinary.js
│   │   │   ├── uploads.js
│   │   │   └── uploadToCloudinary.js
│   │   ├── models/
│   │   │   └── Document.js
│   │   ├── routes/
│   │   │   └── pdfRoutes.js
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB database or MongoDB Atlas
- Cloudinary account

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd PDF-Editor
```

2. Install backend dependencies:

```bash
cd Backend
npm install
```

3. Create `Backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/pdf-editor

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

4. Start the server:

```bash
# Development mode
npm run dev

# Production mode
npm start
```

The server uses `PORT` when it is set. Without `PORT`, it defaults to `5000`.

## Base URLs

Health check:

```text
GET http://localhost:5000/
```

API base URL:

```text
http://localhost:5000/api/pdf
```

## API Reference

### Library Endpoints

| Method | Endpoint | Content Type | Description |
|---|---|---|---|
| `POST` | `/upload` | `multipart/form-data` | Upload a PDF |
| `GET` | `/all` | - | Get all stored PDFs |
| `GET` | `/:id` | - | Get PDF metadata by MongoDB ID |
| `PUT` | `/:id` | `application/json` | Rename the stored PDF |
| `DELETE` | `/:id` | - | Delete the stored PDF |

### Processing Endpoints

| Method | Endpoint | Content Type | Description |
|---|---|---|---|
| `POST` | `/merge` | `multipart/form-data` | Merge PDF files |
| `POST` | `/split` | `multipart/form-data` | Extract a page range |
| `POST` | `/rotate` | `multipart/form-data` | Rotate one page |
| `POST` | `/delete-pages` | `multipart/form-data` | Delete one page |
| `POST` | `/compress` | `multipart/form-data` | Optimize PDF object streams |
| `POST` | `/pdf-to-jpg` | `multipart/form-data` | Convert a PDF to a JPG ZIP |
| `POST` | `/jpg-to-pdf` | `multipart/form-data` | Convert JPG images to a PDF |
| `POST` | `/watermark` | `multipart/form-data` | Add a text watermark |

## Request Formats

### Upload a PDF

```bash
curl -X POST http://localhost:5000/api/pdf/upload \
  -F "pdf=@document.pdf"
```

Example response:

```json
{
  "success": true,
  "message": "PDF uploaded and saved successfully",
  "data": {
    "id": "64f1234567890abcdef12345",
    "originalName": "document.pdf",
    "fileUrl": "https://res.cloudinary.com/example/raw/upload/example.pdf",
    "publicId": "PDF Editor/example",
    "size": 123456,
    "createdAt": "2026-01-01T00:00:00.000Z"
  }
}
```

### Merge PDFs

Use the `pdfs` field for at least two files and no more than five files:

```bash
curl -X POST http://localhost:5000/api/pdf/merge \
  -F "pdfs=@first.pdf" \
  -F "pdfs=@second.pdf" \
  --output merged.pdf
```

### Split PDF

`startPage` and `endPage` are inclusive and use one-based numbering:

```bash
curl -X POST http://localhost:5000/api/pdf/split \
  -F "pdf=@document.pdf" \
  -F "startPage=2" \
  -F "endPage=5" \
  --output split.pdf
```

### Rotate PDF Page

`rotation` must be `90`, `180`, or `270`:

```bash
curl -X POST http://localhost:5000/api/pdf/rotate \
  -F "pdf=@document.pdf" \
  -F "pageNumber=2" \
  -F "rotation=90" \
  --output rotated.pdf
```

### Delete PDF Page

```bash
curl -X POST http://localhost:5000/api/pdf/delete-pages \
  -F "pdf=@document.pdf" \
  -F "page=3" \
  --output deleted-page.pdf
```

The PDF must contain at least two pages.

### Compress PDF

```bash
curl -X POST http://localhost:5000/api/pdf/compress \
  -F "pdf=@document.pdf" \
  --output compressed.pdf
```

Compression uses PDF object streams. It does not guarantee that the generated file will be smaller.

### Convert PDF to JPG

```bash
curl -X POST http://localhost:5000/api/pdf/pdf-to-jpg \
  -F "pdf=@document.pdf" \
  --output converted-images.zip
```

The ZIP contains files named `page-1.jpg`, `page-2.jpg`, and so on.

### Convert JPG to PDF

```bash
curl -X POST http://localhost:5000/api/pdf/jpg-to-pdf \
  -F "images=@page-1.jpg" \
  -F "images=@page-2.jpg" \
  --output converted.pdf
```

Up to 10 images are accepted.

### Add a Watermark

```bash
curl -X POST http://localhost:5000/api/pdf/watermark \
  -F "pdf=@document.pdf" \
  -F "text=CONFIDENTIAL" \
  --output watermarked.pdf
```

### Rename a PDF

```bash
curl -X PUT http://localhost:5000/api/pdf/<mongodb-document-id> \
  -H "Content-Type: application/json" \
  -d '{"originalName":"renamed-document.pdf"}'
```

### Delete a PDF

```bash
curl -X DELETE http://localhost:5000/api/pdf/<mongodb-document-id>
```

## Upload Constraints

- In-memory storage is used by Multer.
- PDF, JPG/JPEG, and PNG MIME types are allowed by the shared upload middleware.
- Each file is limited to 5 MB.
- Merge accepts up to 5 PDF files.
- JPG-to-PDF accepts up to 10 files.
- JPG-to-PDF should receive JPG/JPEG files because the controller uses PDF-lib's JPG embedding API.

## Download Responses

Generated files are sent directly as downloads:

| Operation | Content Type | Filename |
|---|---|---|
| Merge | `application/pdf` | `merged.pdf` |
| Split | `application/pdf` | `split.pdf` |
| Rotate | `application/pdf` | `rotated.pdf` |
| Delete page | `application/pdf` | `deleted-page.pdf` |
| Compress | `application/pdf` | `compressed.pdf` |
| JPG to PDF | `application/pdf` | `converted.pdf` |
| Watermark | `application/pdf` | `watermarked.pdf` |
| PDF to JPG | `application/zip` | `converted-images.zip` |

## Storage

### MongoDB

The `Document` model stores:

- `originalName`
- `fileUrl`
- `publicId`
- `size`
- `createdAt`
- `updatedAt`

### Cloudinary

The uploaded PDF is sent to the `PDF Editor` folder using Cloudinary's automatic resource-type handling.

## Error Responses

Validation and server errors use JSON responses with a success flag:

```json
{
  "success": false,
  "message": "Please upload a PDF file"
}
```

Use the HTTP status code as the primary error indicator. Typical statuses include `400` for invalid input, `404` for missing PDF metadata, and `500` for server or external-service failures.

## Testing

Use Postman or curl to test the API.

For binary responses, use Postman's **Send and Download** option or the `--output` option with curl.

## Production Notes

Before production deployment:

- Restrict CORS to approved frontend origins.
- Add authentication and authorization.
- Improve PDF and image validation beyond MIME-type checks.
- Add request-rate limiting.
- Configure Cloudinary and MongoDB credentials securely.
- Add logging and centralized error handling.
- Add automated API tests.
- Consider temporary or worker-based file storage for large PDFs.

## License

This project is intended for learning and educational use.
