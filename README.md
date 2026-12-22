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

Additional text fields:

- Split: `startPage`, `endPage`
- Rotate: `pageNumber`, `rotation`
- Delete pages: `page`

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
- Multiple JPG images are packaged into a ZIP archive.
- File size, page count, and file validation limits should be enforced before production deployment.

## Future Improvements

- JPG to PDF conversion.
- PDF preview and page navigation.
- PDF text and image editing.
- Add text, signatures, shapes, and annotations.
- Organize and reorder PDF pages.
- AI-powered PDF assistant.
- User authentication and personal document management.
- Responsive React frontend.

## License

This project is currently developed for learning and educational purposes.
