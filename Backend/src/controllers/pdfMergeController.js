const { PDFDocument } = require("pdf-lib");

// Merge uploaded PDFs and return the result as a download.
const mergePDF = async (req, res) => {
  try {
    // Check that at least two PDF files were uploaded.
    if (!req.files || req.files.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Please upload at least 2 PDF files",
      });
    }

    // Create a new PDF to hold the merged pages.
    const mergedPDF = await PDFDocument.create();

    // Copy each uploaded PDF's pages into the merged document.
    for (const file of req.files) {
      const pdf = await PDFDocument.load(file.buffer);
      const pageIndexes = pdf.getPageIndices();
      const copiedPages = await mergedPDF.copyPages(pdf, pageIndexes);

      copiedPages.forEach((page) => {
        mergedPDF.addPage(page);
      });
    }

    // Save the merged PDF and send it as a downloadable response.
    const mergedBytes = await mergedPDF.save();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'attachment; filename="merged.pdf"');

    return res.status(200).send(Buffer.from(mergedBytes));
  } catch (error) {
    console.error("Merge PDF Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to merge PDF files",
    });
  }
};

module.exports = { mergePDF };
