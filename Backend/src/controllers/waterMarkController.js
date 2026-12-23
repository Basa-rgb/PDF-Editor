const { PDFDocument, rgb, degrees } = require("pdf-lib");

const watermarkPDF = async (req, res) => {
  try {
    // Check whether a PDF was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file",
      });
    }

    // Get water mark from req body
    const { text } = req.body;

    // Check whether watermark text was provided
    if (!text || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide watermark text",
      });
    }

    // Load the PDF document
    const pdf = await PDFDocument.load(req.file.buffer);

    // get total pages
    // const totalPages = pdf.getPageCount();

    // get all pages
    const pages = pdf.getPages();

    // loop through all pages
    for (const page of pages) {
      const { width, height } = page.getSize();

      //   draw the watermark
      page.drawText(text.trim(), {
        x: width / 2,
        y: height / 2,
        size: 40,
        color: rgb(0.7, 0.7, 0.7),
        opacity: 0.4,
        rotate: degrees(45),
      });

      // Save the modified PDF
      const pdfBytes = await pdf.save();

      // Set response headers
      res.setHeader("Content-Type", "application/pdf");

      res.setHeader(
        "Content-Disposition",
        'attachment; filename="watermarked.pdf"',
      );

      // Send the watermarked PDF
      return res.status(200).send(Buffer.from(pdfBytes));
    }
  } catch (error) {
    console.error("Watermark PDF Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to add watermark to PDF",
    });
  }
};

module.exports = { watermarkPDF };
