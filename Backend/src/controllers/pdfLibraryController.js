const Document = require("../models/Document");
const deleteFromCloudinary = require("../middlewares/deleteFromCloudinary");

// Get all PDFs, newest first.
const getAllPDF = async (req, res) => {
  try {
    const documents = await Document.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      message: "Fetch all pdf successfully",
      total: documents.length,
      data: documents,
    });
  } catch (error) {
    console.error("Get PDFs Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch PDFs",
    });
  }
};

// Get a PDF by its MongoDB ID.
const getPDFById = async (req, res) => {
  try {
    // Read and validate the PDF ID from the URL.
    const { id } = req.params;

    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid PDF ID",
      });
    }

    // Find the PDF and return a not-found response when it does not exist.
    const document = await Document.findById(id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "PDF not found",
      });
    }

    // Return the matching PDF metadata.
    return res.status(200).json({
      success: true,
      message: "PDF fetched successfully",
      data: document,
    });
  } catch (error) {
    console.error("Get PDF Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch PDF",
    });
  }
};

// Delete a PDF from Cloudinary and remove its MongoDB metadata.
const deletePDF = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate the MongoDB ID.
    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Id",
      });
    }

    // Find the PDF before deleting its Cloudinary file.
    const document = await Document.findById(id);
    if (!document) {
      return res.status(404).json({
        success: false,
        message: "PDF not found",
      });
    }

    // Delete the file from Cloudinary.
    const result = await deleteFromCloudinary(document.publicId);

    console.log("Cloudinary Delete Result:", result);
    if (result.result !== "ok") {
      return res.status(500).json({
        success: false,
        message: "Failed to delete from Cloudinary",
      });
    }

    // Delete the PDF metadata from MongoDB.
    await Document.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "PDF deleted successfully",
    });
  } catch (error) {
    console.error("Delete PDF Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete PDF",
    });
  }
};

// Update a PDF's display name.
const updatePDF = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate the MongoDB ID.
    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Id",
      });
    }

    const document = await Document.findById(id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "PDF not found",
      });
    }

    const { originalName } = req.body;

    // Require a non-empty PDF name.
    if (!originalName || !originalName.trim()) {
      return res.status(400).json({
        success: false,
        message: "PDF name is required",
      });
    }

    document.originalName = originalName.trim();
    await document.save();

    return res.status(200).json({
      success: true,
      message: "PDF updated successfully",
      data: document,
    });
  } catch (error) {
    console.error("Update PDF Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update PDF",
    });
  }
};

module.exports = {
  getAllPDF,
  getPDFById,
  deletePDF,
  updatePDF,
};
