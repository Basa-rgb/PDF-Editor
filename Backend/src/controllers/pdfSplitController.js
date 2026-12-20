const { PDFDocument } = require("pdf-lib");

// Extract a page range from an uploaded PDF and return it as a download.
const splitPDF = async (req, res) => {
  try {
    // Check whether a PDF file was uploaded.
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file",
      });
    }

    // Read the requested page range and load the uploaded PDF.
    const { startPage, endPage } = req.body;
    const start = Number(startPage);
    const end = Number(endPage);
    const sourcePDF = await PDFDocument.load(req.file.buffer);
    const totalPages = sourcePDF.getPageCount();

    // Validate the requested range against the PDF's page count.
    if (
      !Number.isInteger(start) ||
      !Number.isInteger(end) ||
      start < 1 ||
      end < start ||
      end > totalPages
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid page range",
      });
    }

    // Convert the 1-based page range into PDF page indexes.
    const newPDF = await PDFDocument.create();
    const pageIndexes = Array.from(
      { length: end - start + 1 },
      (_, index) => start - 1 + index,
    );
    const copiedPages = await newPDF.copyPages(sourcePDF, pageIndexes);

    // Add the selected pages to the new PDF.
    copiedPages.forEach((page) => newPDF.addPage(page));

    // Save and return the extracted pages as a downloadable PDF.
    const pdfBytes = await newPDF.save();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'attachment; filename="split.pdf"');

    return res.status(200).send(Buffer.from(pdfBytes));
  } catch (error) {
    console.error("Split PDF Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to split PDF",
    });
  }
};

module.exports = { splitPDF };
