const { PDFDocument, degrees } = require("pdf-lib");

const rotatePDF = async (req, res) => {
  try {
    // Check whether the user uploaded a PDF file
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file",
      });
    }

    // Get page number and rotation angle from request body
    const { pageNumber, rotation } = req.body;

    // Convert string values into numbers
    const page = Number(pageNumber);
    const angle = Number(rotation);

    // Load the uploaded PDF from the buffer
    const pdf = await PDFDocument.load(req.file.buffer);

    // Get total number of pages in the uploaded PDF
    const totalPages = pdf.getPageCount();

    // Validate page number
    if (!Number.isInteger(page) || page < 1 || page > totalPages) {
      return res.status(400).json({
        success: false,
        message: `Page number must be between 1 and ${totalPages}`,
      });
    }

    // Validate rotation angle
    if (![90, 180, 270].includes(angle)) {
      return res.status(400).json({
        success: false,
        message: "Rotation must be 90, 180, or 270 degrees",
      });
    }

    // Get the selected page (PDF indexes start from 0)
    const selectedPage = pdf.getPage(page - 1);

    // Rotate the selected page
    selectedPage.setRotation(degrees(angle));

    // Save the modified PDF
    const pdfBytes = await pdf.save();

    // Set PDF response headers
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'attachment; filename="rotated.pdf"');

    // Send the rotated PDF
    return res.status(200).send(Buffer.from(pdfBytes));
  } catch (error) {
    console.error("Rotate PDF Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to rotate PDF",
    });
  }
};

module.exports = { rotatePDF };
