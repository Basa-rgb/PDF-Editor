# PDF Editor

A lightweight, web-based PDF editor built using the MERN stack. The project aims to provide essential PDF management and conversion tools through a simple and user-friendly interface.

## Features

### Implemented Features

- **Upload PDF** – Upload PDF files using Multer and store files in Cloudinary.
- **Get All PDFs** – Retrieve uploaded PDF documents.
- **Get PDF by ID** – Retrieve a specific PDF document using its MongoDB ID.
- **Delete PDF** – Delete PDF files from Cloudinary and remove their metadata from MongoDB.
- **Rename PDF** – Update the original filename.
- **Merge PDF** – Combine multiple PDF files into a single PDF.
- **Split PDF** – Extract a selected page range from a PDF.
- **Rotate PDF** – Rotate a selected PDF page.
- **Delete PDF Pages** – Remove a selected page from a PDF.
- **Compress PDF** – Apply basic PDF optimization.
- **PDF to JPG** – Convert PDF pages into JPG images and download them as a ZIP archive.
- **JPG to PDF** – Combine uploaded JPG images into a PDF, with one image per page.

## Technology Stack

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- Cloudinary
- PDF-lib
- PDF.js (`pdfjs-dist`)
- @napi-rs/canvas
- Sharp
- Archiver

### Frontend (Planned / In Development)

- React.js
- Vite
- Tailwind CSS v4
- React Router
- Redux Toolkit
- Axios
- PDF.js
- React Konva
- Lucide React

## Project Structure

```text
PDF-Editor/
│
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── cloudinary.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── pdfController.js
│   │   │   └── pdfToJpgController.js
│   │   │
│   │   ├── middlewares/
│   │   │   ├── uploads.js
│   │   │   ├── uploadToCloudinary.js
│   │   │   └── deleteFromCloudinary.js
│   │   │
│   │   ├── models/
│   │   │   └── Document.js
│   │   │
│   │   ├── routes/
│   │   │   └── pdfRoutes.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env
│   ├── .gitignore
│   └── package.json
│
└── Frontend/
    └── (React application)
```

*The structure above is representative; adjust filenames to match your actual project.*

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

```bash
cd PDF-Editor
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

### 3. Environment Variables

Create a `.env` file inside the Backend directory.

```env
PORT=3000

MONGO_URI=your_mongodb_connection_string

CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Use the exact environment variable names expected by your configuration files.

### 4. Start the Backend Server

```bash
npm run dev
```

The backend server will run at:

```text
http://localhost:3000
```

## API Endpoints

Base URL:

```text
http://localhost:3000/api/pdf
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/upload` | Upload a PDF |
| GET | `/all` | Get all PDFs |
| GET | `/:id` | Get PDF by ID |
| PUT | `/:id` | Rename PDF |
| DELETE | `/:id` | Delete PDF |
| POST | `/merge` | Merge multiple PDFs |
| POST | `/split` | Split PDF pages |
| POST | `/rotate` | Rotate a PDF page |
| POST | `/delete-pages` | Delete a PDF page |
| POST | `/compress` | Compress PDF |
| POST | `/pdf-to-jpg` | Convert PDF to JPG |
| POST | `/jpg-to-pdf` | Convert JPG images to PDF |

### File Upload Fields

| Endpoint | Form-data field |
|---|---|
| `/upload` | `pdf` |
| `/merge` | `pdfs` (multiple files) |
| `/split` | `pdf` |
| `/rotate` | `pdf` |
| `/delete-pages` | `pdf` |
| `/compress` | `pdf` |
| `/pdf-to-jpg` | `pdf` |
| `/jpg-to-pdf` | `images` (multiple JPG files; up to 10) |

Additional text fields:

- Split: `startPage`, `endPage`
- Rotate: `pageNumber`, `rotation`
- Delete pages: `page`

### JPG to PDF

Send one or more JPG images as `multipart/form-data` using the `images` field:

```http
POST /api/pdf/jpg-to-pdf
Content-Type: multipart/form-data

images: <first JPG image>
images: <another JPG image>
```

The controller embeds each image into a new PDF page sized to the image dimensions. The response is a downloadable PDF, not JSON:

```http
HTTP/1.1 200 OK
Content-Type: application/pdf
Content-Disposition: attachment; filename="converted.pdf"
```

If no images are uploaded, the controller returns:

```json
{
  "success": false,
  "message": "Please upload at least one JPG image"
}
```

If conversion fails, it returns:

```json
{
  "success": false,
  "message": "Failed to convert JPG images to PDF"
}
```

**Current implementation notes:** the shared Multer middleware accepts JPG and PNG image MIME types, but this controller uses `pdf-lib`'s `embedJpg` method. Upload JPG/JPEG images only; PNG files may pass Multer but fail during conversion and return the generic 500 error. Each image is limited to 5 MB, and the route accepts up to 10 images.

## Testing

The backend APIs can be tested using [Postman](https://www.postman.com/).

For PDF processing endpoints that return files, use Postman's **Send and Download** option to save the generated PDF or ZIP response.

## Storage

- **MongoDB:** Stores PDF document metadata.
- **Cloudinary:** Stores uploaded PDF files.
- **Multer:** Handles incoming file uploads.

## Important Notes

- PDF compression currently performs basic optimization using `pdf-lib`; it does not guarantee a smaller file size.
- PDF to JPG conversion renders each PDF page into a JPG image.
- JPG to PDF conversion places each uploaded JPG on its own PDF page.
- Multiple JPG images are packaged into a ZIP archive.
- File size, page count, and file validation limits should be enforced before production deployment.

## Future Improvements

- PDF preview and page navigation.
- PDF text and image editing.
- Add text, signatures, shapes, and annotations.
- Organize and reorder PDF pages.
- AI-powered PDF assistant.
- User authentication and personal document management.
- Responsive React frontend.

## License

This project is currently developed for learning and educational purposes.