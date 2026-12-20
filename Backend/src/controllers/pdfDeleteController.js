const { PDFDocument } = require("pdf-lib");

// Remove a selected page from an uploaded PDF.
const deletePDFPages = async (req, res) => {
  try {
    // Check whether a PDF file was uploaded.
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload the PDF",
      });
    }

    // Load the PDF and read the requested page number.
    const pdfFile = req.file;
    const pdf = await PDFDocument.load(pdfFile.buffer);
    const totalPages = pdf.getPageCount();
    const { page } = req.body;
    const pageNumber = Number(page);

    // Validate the page number against the PDF's page count.
    if (
      !Number.isInteger(pageNumber) ||
      pageNumber < 1 ||
      pageNumber > totalPages
    ) {
      return res.status(400).json({
        success: false,
        message: `Page number must be between 1 and ${totalPages}`,
      });
    }

    // Keep at least one page in the resulting PDF.
    if (totalPages === 1) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete the only page in the PDF",
      });
    }

    // Require a page number in the request.
    if (!page || page.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Page number is required",
      });
    }

    // Remove the selected page and return the updated PDF as a download.
    pdf.removePage(pageNumber - 1);

    const pdfBytes = await pdf.save();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="deleted-page.pdf"',
    );

    return res.status(200).send(Buffer.from(pdfBytes));
  } catch (error) {
    console.error("Delete PDF Page Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete PDF page",
    });
  }
};

module.exports = { deletePDFPages };
