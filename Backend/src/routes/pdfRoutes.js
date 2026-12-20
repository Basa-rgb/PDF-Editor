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

router.get("/all", getAllPDF);
router.get("/:id", getPDFById);
router.delete("/:id", deletePDF);
router.put("/:id", updatePDF);

module.exports = router;
