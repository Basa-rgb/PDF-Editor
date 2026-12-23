const express = require("express");
const router = express.Router();

const { uploadPDF } = require("../controllers/pdfUploadController");
const {
  getAllPDF,
  getPDFById,
  deletePDF,
  updatePDF,
} = require("../controllers/pdfLibraryController");
const { mergePDF } = require("../controllers/pdfMergeController");
const { splitPDF } = require("../controllers/pdfSplitController");
const { rotatePDF } = require("../controllers/pdfRotateController");

const upload = require("../middlewares/uploads");
const { deletePDFPages } = require("../controllers/pdfDeleteController");
const { compressPDF } = require("../controllers/pdfCompressController");
const { pdfToJPG } = require("../controllers/pdfToJpgController");
const { jpgToPDF } = require("../controllers/jpgToPDFController");
const { watermarkPDF } = require("../controllers/waterMarkController");

// Upload single PDF
router.post("/upload", upload.single("pdf"), uploadPDF);

// Merge multiple PDFs
router.post("/merge", upload.array("pdfs", 5), mergePDF);

// split pdf
router.post("/split", upload.single("pdf"), splitPDF);

// Rotate PDF
router.post("/rotate", upload.single("pdf"), rotatePDF);

// Delete PDF pages
router.post("/delete-pages", upload.single("pdf"), deletePDFPages);

// compress PDF 
router.post("/compress", upload.single("pdf"),compressPDF);

// Convert PDF to JPG
router.post("/pdf-to-jpg", upload.single("pdf"), pdfToJPG);


// Convert JPG images to PDF
router.post("/jpg-to-pdf", upload.array("images", 10), jpgToPDF);


// Add watermark to PDF
router.post("/watermark", upload.single("pdf"), watermarkPDF);

router.get("/all", getAllPDF);
router.get("/:id", getPDFById);
router.delete("/:id", deletePDF);
router.put("/:id", updatePDF);

module.exports = router;
