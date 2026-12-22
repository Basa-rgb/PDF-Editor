const pdfjsLib = require("pdfjs-dist/legacy/build/pdf.mjs");
const { createCanvas } = require("@napi-rs/canvas");
const sharp = require("sharp");
const archiver = require("archiver");
const path = require("path");
const { pathToFileURL } = require("url");

// Convert PDF to JPG
const pdfToJPG = async (req, res) => {
  try {
    // Check whether a PDF file was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF",
      });
    }

    // configuration
    const standardFontDataUrl = pathToFileURL(
      path.resolve(
        process.cwd(),
        "node_modules",
        "pdfjs-dist",
        "standard_fonts",
      ) + path.sep,
    ).href;

    // load pdf 
    const loadingTask = pdfjsLib.getDocument({
      data: new Uint8Array(req.file.buffer),
      standardFontDataUrl,
      useSystemFonts: true,
    });

    // Wait until the PDF is loaded
    const pdf = await loadingTask.promise;

    // Get total number of pages
    const totalPages = pdf.numPages;

    // Store converted JPG images
    const jpgImages = [];

    // Loop through every PDF page
    for (let i = 1; i <= totalPages; i++) {
      // Get the current page
      const page = await pdf.getPage(i);

      // Define page rendering scale
      const viewport = page.getViewport({
        scale: 2,
      });

      // Create canvas
      const canvas = createCanvas(
        Math.ceil(viewport.width),
        Math.ceil(viewport.height),
      );

      // Get canvas context
      const context = canvas.getContext("2d");

      // Render PDF page onto canvas
      await page.render({
        canvasContext: context,
        viewport,
      }).promise;

      // Convert canvas into PNG buffer
      const pngBuffer = canvas.toBuffer("image/png");

      // Convert PNG into JPG
      const jpgBuffer = await sharp(pngBuffer).jpeg({ quality: 80 }).toBuffer();

      // Store JPG buffer
      jpgImages.push(jpgBuffer);

      // Release page resources
      page.cleanup();
    }

    // Set ZIP response headers
    res.setHeader("Content-Type", "application/zip");

    res.setHeader(
      "Content-Disposition",
      'attachment; filename="converted-images.zip"',
    );

    // Create ZIP archive
    const archive = archiver("zip", {
      zlib: { level: 9 },
    });

    // Handle ZIP errors
    archive.on("error", (error) => {
      console.error("ZIP Error:", error);
      res.destroy(error);
    });

    // Connect archive to response
    archive.pipe(res);

    // Add JPG images into ZIP
    jpgImages.forEach((image, index) => {
      archive.append(image, {
        name: `page-${index + 1}.jpg`,
      });
    });

    // Finish ZIP creation
    await archive.finalize();
  } catch (error) {
    console.error("PDF to JPG Error:", error);

    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message: "Failed to convert PDF to JPG",
      });
    }

    res.destroy(error);
  }
};

module.exports = { pdfToJPG };
