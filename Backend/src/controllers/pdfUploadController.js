const uploadToCloudinary = require("../middlewares/uploadToCloudinary");
const Document = require("../models/Document");

// Upload a PDF to Cloudinary and save its metadata.
const uploadPDF = async (req, res) => {
  try {
    // Check whether a PDF was uploaded.
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file",
      });
    }

    // Upload the PDF to Cloudinary.
    const file = await uploadToCloudinary(req.file.buffer);

    // Save the PDF information in MongoDB.
    const document = await Document.create({
      originalName: req.file.originalname,
      fileUrl: file.secure_url,
      publicId: file.public_id,
      size: req.file.size,
    });

    // Return the saved PDF details.
    return res.status(201).json({
      success: true,
      message: "PDF uploaded and saved successfully",
      data: {
        id: document._id,
        originalName: document.originalName,
        fileUrl: document.fileUrl,
        publicId: document.publicId,
        size: document.size,
        createdAt: document.createdAt,
      },
    });
  } catch (error) {
    console.error("PDF Upload Error:", error);

    return res.status(500).json({
      success: false,
      message: "PDF upload failed",
    });
  }
};

module.exports = { uploadPDF };
