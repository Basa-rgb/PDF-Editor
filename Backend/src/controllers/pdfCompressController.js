const { PDFDocument } = require("pdf-lib");

// compress PDF

const compressPDF = async (req, res) => {
  try {
    // check pdf exit or not
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload PDF",
      });
    }

    // load pdf form buffer
    const pdf = await PDFDocument.load(req.file.buffer);

    // save pdf with object stream
    const pdfBytes = await pdf.save({
      useObjectStreams: true,
    });

    // set PDF response Headers
    res.setHeader("content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="compressed.pdf"',
    );

    // Send the PDF
    return res.status(200).send(Buffer.from(pdfBytes));
  } catch (error) {
    console.error("Compress PDF Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to compress PDF",
    });
  }
};


module.exports ={compressPDF}