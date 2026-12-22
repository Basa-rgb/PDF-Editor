const { PDFDocument } = require("pdf-lib");

const jpgToPDF = async (req, res) => {
  try {
    // Check whether images were uploaded
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please upload at least one JPG image",
      });
    }

    // Create a new PDF document
    const pdf = await PDFDocument.create();

    for (const file of req.files) {
      // Embed the JPG image into the PDF
      const image = await pdf.embedJpg(file.buffer);

      // Get image width and height
      const innerWidth = image.width;
      const innerHeight = image.height;

      // Create a PDF page with the same dimensions as the image
      const page = pdf.addPage([innerWidth, innerHeight]);

      // Draw the image on the PDF page
      page.drawImage(image, {
        x: 0,
        y: 0,
        width: innerWidth,
        height: innerHeight,
      });
    }

     // save the pdf
    const pdfBytes = await pdf.save();

    // Set response headers
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="converted.pdf"',
    );

    // Send the generated PDF
    return res.status(200).send(Buffer.from(pdfBytes));

   
  } catch (error) {
    console.error("JPG to PDF Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to convert JPG images to PDF",
    });
  }
};


module.exports ={jpgToPDF}