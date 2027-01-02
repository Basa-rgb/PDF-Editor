const { PDFDocument } = require("pdf-lib");
const mongoose = require("mongoose");
const Document = require("../models/Document");
const uploadToCloudinary = require("../middlewares/uploadToCloudinary");

// Merge original PDF with additional uploaded PDFs.
const mergePDF = async (req, res) => {
  try {
    const { pdfId } = req.body;

    // Validate original PDF ID.
    if (!pdfId || !mongoose.Types.ObjectId.isValid(pdfId)) {
      return res.status(400).json({
        success: false,
        message: "Valid PDF ID is required",
      });
    }

    // Check additional PDFs.
    if (!req.files || req.files.length < 1) {
      return res.status(400).json({
        success: false,
        message: "Please add at least one additional PDF",
      });
    }

    // Find original PDF in MongoDB.
    const originalDocument = await Document.findById(pdfId);

    if (!originalDocument) {
      return res.status(404).json({
        success: false,
        message: "Original PDF not found",
      });
    }

    // Retrieve original PDF from Cloudinary.
    // Retrieve original PDF from Cloudinary.
    const response = await fetch(originalDocument.fileUrl);

    if (!response.ok) {
      throw new Error("Failed to retrieve original PDF");
    }

    const originalBuffer = Buffer.from(await response.arrayBuffer());

    // Create merged PDF.
    const mergedPDF = await PDFDocument.create();

    // Original PDF comes first.
    const allPDFs = [originalBuffer, ...req.files.map((file) => file.buffer)];

    // Copy pages from every PDF.
    for (const buffer of allPDFs) {
      const pdf = await PDFDocument.load(buffer);
      const pageIndexes = pdf.getPageIndices();

      const copiedPages = await mergedPDF.copyPages(pdf, pageIndexes);

      copiedPages.forEach((page) => {
        mergedPDF.addPage(page);
      });
    }

    // Save merged PDF.
    // Save merged PDF as Buffer.
    const mergedBytes = await mergedPDF.save();
    const mergedBuffer = Buffer.from(mergedBytes);

    // Upload merged PDF to Cloudinary.
    const cloudinaryFile = await uploadToCloudinary(mergedBuffer);

    // Save merged PDF details in MongoDB.
    const savedDocument = await Document.create({
      originalName: `merged_${originalDocument.originalName}`,
      fileUrl: cloudinaryFile.secure_url,
      publicId: cloudinaryFile.public_id,
      size: mergedBuffer.length,
    });

    // Return saved document information.
    return res.status(201).json({
      success: true,
      message: "PDF merged and saved successfully",
      data: {
        id: savedDocument._id,
        originalName: savedDocument.originalName,
        fileUrl: savedDocument.fileUrl,
        publicId: savedDocument.publicId,
        size: savedDocument.size,
      },
    });
  } catch (error) {
    console.error("Merge PDF Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to merge PDF files",
    });
  }
};

module.exports = { mergePDF };
