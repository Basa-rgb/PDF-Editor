import { useEffect, useRef, useState } from "react";
import {
  FileUp,
  FileText,
  CloudUpload,
  Zap,
  ShieldCheck,
  X,
} from "lucide-react";
import axios from "axios";
import PDFThumbnail from "../Common/PDFThumbnail";

const Hero = ({ file, setFile, uploadedPDF, setUploadedPDF }) => {
  // state and useRef
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  // true if this PDF is already uploaded
  const hasUploaded = Boolean(uploadedPDF);

  // common file logic
  const selectFile = (selected) => {
    if (!selected) return;

    if (selected.type !== "application/pdf") {
      alert("Please select a valid PDF file.");
      return;
    }

    setFile(selected);
    setUploadSuccess(false);
    setUploadError("");
    setUploadedPDF(null);
  };

  // function  handle change
  const handleFileChange = (e) => {
    //  pass the selected file.
    selectFile(e.target.files[0]);

    // Reset input so the same PDF can be selected again
    e.target.value = "";
  };

  // Handle Drop
  const handleDrop = (e) => {
    // Prevent browser default behavior
    e.preventDefault();

    // Reset dragging state
    setIsDragging(false);

    if (isUploading) return;

    selectFile(e.dataTransfer.files[0]);
  };

  // handle upload
  const handleUpload = async () => {
    if (isUploading) return;

    if (!file) {
      alert("Please select a PDF first.");
      return;
    }

    setIsUploading(true);
    setUploadError("");
    setUploadSuccess(false);

    const formData = new FormData();
    formData.append("pdf", file);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/pdf/upload",
        formData,
      );

      if (response.data.success) {
        setUploadSuccess(true);
        setUploadedPDF(response.data.data);
      }
    } catch (error) {
      console.error("Upload failed:", error);

      setUploadError(
        error.response?.data?.message || "Upload failed. Please try again.",
      );
    } finally {
      setIsUploading(false);
    }
  };

  // handling success msg with disapper within 3 sec
  useEffect(() => {
    if (!uploadSuccess) return;

    const timer = setTimeout(() => {
      setUploadSuccess(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [uploadSuccess]);

  // handling error msg with disapper within 3 sec
  useEffect(() => {
    if (!uploadError) return;

    const timer = setTimeout(() => {
      setUploadError("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [uploadError]);

  return (
    <section className="px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-4xl text-center">
        {/* Header section */}
        <h1 className="text-3xl text-black font-heading leading-tight sm:text-4xl md:text-6xl font-semibold">
          YOUR PDF TOOLS
          <span className="block text-lg text-[#E5322D] sm:text-2xl md:text-5xl">
            ALL IN ONE PLACE.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-400">
          Edit, convert, merge, split and manage your PDF files easily with our
          simple online PDF editor.
        </p>

        {/* Upload section */}
        <div
          className={`mx-auto mt-8 w-full max-w-2xl rounded-2xl border-2 border-dashed p-5 transition-colors cursor-pointer sm:mt-12 sm:p-8 md:p-10 ${
            isDragging
              ? "border-[#E5322D]"
              : "border-orange-500  hover:border-[#E5322D]"
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => {
            setIsDragging(false);
          }}
          onDrop={handleDrop}
        >
          {file ? (
            <>
              <PDFThumbnail file={file} />
              <button
                onClick={handleUpload}
                disabled={isUploading || hasUploaded}
                className="mt-6 rounded-lg bg-[#E5322D] px-8 py-3 font-semibold text-white transition hover:bg-red-600 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isUploading
                  ? "Uploading..."
                  : hasUploaded
                    ? "Uploaded"
                    : "Upload PDF"}
              </button>

              {/* success message */}
              {uploadSuccess && (
                <p className="text-sm text-green-500 mt-4 font-semibold">
                  PDF upload successfully
                </p>
              )}

              {/* Error meessage */}
              {uploadError && (
                <p className="mt-4 text-sm font-semibold text-red-500">
                  {uploadError}
                </p>
              )}

              <h2 className="mt-5 max-w-full truncate text-lg font-semibold ">
                {file.name}
              </h2>

              <p className="mt-2 text-sm font-semibold ">
                PDF Document : {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>

              <button
                disabled={isUploading}
                onClick={() => {
                  setFile(null);
                  fileInputRef.current.value = "";
                  setUploadError("");
                  setUploadSuccess(false);
                  setUploadedPDF(null);
                }}
                className="mt-4 cursor-pointer  bg-gray-300 px-2 py-1 transition hover:bg-red-500 "
              >
                <X size={27} />
              </button>
            </>
          ) : (
            /* Default upload structure */
            <div>
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#E5322D]/25">
                <CloudUpload size={34} />
              </div>

              <h2 className="mt-6 text-xl font-semibold ">Drop here</h2>

              <p className="mt-2 text-sm text-gray-400">
                Drag and drop your PDF file here, or browse your device.
              </p>

              <button
                onClick={() => fileInputRef.current.click()}
                className="mx-auto mt-6 flex cursor-pointer items-center justify-center gap-2 rounded-md bg-[#E5322D] px-6 py-3 text-lg font-semibold text-white transition hover:bg-[#E5322D]/90"
              >
                <FileUp size={24} />
                Choose PDF
              </button>
            </div>
          )}

          {/* Hidden file input */}
          <input
            type="file"
            className="hidden"
            accept="application/pdf"
            ref={fileInputRef}
            onChange={handleFileChange}
          />

          <p className="mt-6 text-xs text-gray-500">Supported format: PDF</p>
        </div>

        {/* Trust information */}
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-500">
          <span className="flex items-center gap-2">
            <FileText size={16} />
            Easy to use
          </span>

          <span className="flex items-center gap-2">
            <ShieldCheck size={16} />
            Secure file processing
          </span>

          <span className="flex items-center gap-2">
            <Zap size={16} />
            No complicated setup
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;