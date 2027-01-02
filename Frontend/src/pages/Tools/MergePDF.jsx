import axios from "axios";
import { useRef, useState, useEffect } from "react";
import { FileText, Plus, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

const MAX_FILES = 4;
GlobalWorkerOptions.workerSrc = pdfWorker;

const MergePDF = () => {
  const fileInputRef = useRef(null);
  const [storgeMergePDF, setstorgeMergePDF] = useState([]);

  // for preview
  const [pdfPreviews, setPdfPreviews] = useState([]);
  const [previewError, setPreviewError] = useState("");
  const [isPreviewLoading, setIsPreviewLoading] = useState(true);

  const getFileKey = (file) => `${file.name}-${file.size}`;

  const openFilePicker = () => fileInputRef.current.click();

  const handleChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    e.target.value = "";
    const seenFiles = new Set(storgeMergePDF.map(getFileKey));
    const invalidFiles = selectedFiles.filter(
      (file) => file.type !== "application/pdf",
    );

    if (invalidFiles.length > 0) {
      alert("Please select only PDF files.");
      return;
    }

    const uniqueFiles = selectedFiles.filter((file) => {
      const fileKey = getFileKey(file);
      if (seenFiles.has(fileKey)) return false;
      seenFiles.add(fileKey);
      return true;
    });

    if (storgeMergePDF.length + uniqueFiles.length > MAX_FILES) {
      alert(`You can add a maximum of ${MAX_FILES} additional PDFs.`);
      return;
    }

    setstorgeMergePDF((prevFiles) => [...prevFiles, ...uniqueFiles]);

    if (uniqueFiles.length < selectedFiles.length) {
      alert("Duplicate PDF detected!");
    }
  };

  const handleRemoveFile = (removeIndex) => {
    setstorgeMergePDF((prevFiles) =>
      prevFiles.filter((_, index) => index !== removeIndex),
    );
  };

  // location finding of the url
  const location = useLocation();

  const pdfId = location.state?.pdfId;
  const fileUrl = location.state?.fileUrl;
  const originalName = location.state?.originalName;

  const [isMerging, setIsMerging] = useState(false);

  const handleMerge = async () => {
    if (!pdfId) {
      alert("Original PDF ID is missing. Please upload a PDF again.");
      return;
    }

    if (storgeMergePDF.length === 0) {
      alert("Please add at least one PDF to merge.");
      return;
    }

    const formData = new FormData();
    formData.append("pdfId", pdfId);

    storgeMergePDF.forEach((pdf) => {
      formData.append("pdfs", pdf);
    });

    setIsMerging(true);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/pdf/merge",
        formData,
      );

      const mergedPDF = response.data.data;

      // Fetch merged PDF from Cloudinary.
      const pdfResponse = await axios.get(mergedPDF.fileUrl, {
        responseType: "blob",
      });

      // Create download URL.
      const url = window.URL.createObjectURL(pdfResponse.data);

      const link = document.createElement("a");
      link.href = url;
      link.download = mergedPDF.originalName;

      document.body.appendChild(link);
      link.click();
      link.remove();

      // Clean up temporary URL.
      setTimeout(() => {
        window.URL.revokeObjectURL(url);
      }, 1000);
    } catch (error) {
      console.error("Merge failed:", error);

      alert("Failed to merge PDFs. Please try again.");
    } finally {
      setIsMerging(false);
    }
  };

  const renderPDFPages = async (source) => {
    const loadingTask =
      source instanceof File
        ? getDocument({ data: await source.arrayBuffer() })
        : getDocument({ url: source });

    const pdfDocument = await loadingTask.promise;

    const pages = [];

    for (let pageNumber = 1; pageNumber <= pdfDocument.numPages; pageNumber++) {
      const page = await pdfDocument.getPage(pageNumber);
      const viewport = page.getViewport({ scale: 1.2 });

      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");

      canvas.width = viewport.width;
      canvas.height = viewport.height;
      canvas.className = "block max-w-full h-auto bg-white shadow-md";

      await page.render({
        canvasContext: context,
        viewport,
      }).promise;

      pages.push({
        pageNumber,
        canvas,
      });
    }

    return pages;
  };

  // useeffect for preview
  useEffect(() => {
    let cancelled = false;

    const renderAllPDFs = async () => {
      try {
        setPreviewError("");
        setIsPreviewLoading(true);
        setPdfPreviews([]);

        if (!fileUrl) {
          throw new Error("Original PDF URL is missing.");
        }

        // Render original uploaded PDF.
        const originalPages = await renderPDFPages(fileUrl);

        const previews = [
          {
            documentName: originalName || "Original PDF",
            pages: originalPages,
          },
        ];

        // Render all additional PDFs.
        for (const pdf of storgeMergePDF) {
          const pages = await renderPDFPages(pdf);

          previews.push({
            documentName: pdf.name,
            pages,
          });
        }

        if (!cancelled) {
          setPdfPreviews(previews);
          setIsPreviewLoading(false);
        }
      } catch (error) {
        if (!cancelled) {
          console.error("PDF Preview Error:", error);
          setPreviewError(error.message);
          setIsPreviewLoading(false);
        }
      }
    };

    renderAllPDFs();

    return () => {
      cancelled = true;
    };
  }, [fileUrl, originalName, storgeMergePDF]);

  return (
    <div className="py-12 px-4 ">
      <div className="flex flex-col justify-center items-center text-center">
        <h1 className="font-bold text-2xl md:text-4xl">Merge PDF</h1>
        <p className="pt-2 text-gray-500 text-xs md:text-lg">
          Combine your PDF files into one document
        </p>
      </div>

      <div className="mt-5 max-w-7xl mx-auto flex items-center justify-center gap-4 rounded-xl border border-gray-200 p-4">
        <div className="rounded-lg bg-red-50 p-3 text-red-500">
          <FileText size={28} />
        </div>
        <div>
          <h3 className="font-medium">{originalName || "Your uploaded PDF"}</h3>
          <p className="text-sm text-gray-500">
            Already uploaded · First document
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 py-10 lg:grid-cols-2">
        {/* left side */}

        <div className="mb-8 self-center  rounded-xl border-2 border-dashed border-red-500 p-6">
          {storgeMergePDF.length === 0 ? (
            <button
              type="button"
              onClick={openFilePicker}
              className="flex w-full flex-col items-center gap-3 py-4 cursor-pointer"
            >
              <Plus size={30} className="text-gray-500" />
              <span className="font-semibold">Add more PDF files</span>
              <span className="text-sm text-gray-500">
                Select additional PDF files to merge
              </span>
            </button>
          ) : (
            <div className="space-y-3">
              {storgeMergePDF.map((pdf, index) => (
                <div
                  key={getFileKey(pdf)}
                  className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="rounded-lg bg-red-50 p-3 text-red-500">
                      <FileText size={24} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate font-medium">{pdf.name}</h3>
                      <p className="text-sm text-gray-500">
                        {(pdf.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveFile(index)}
                    className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-500"
                  >
                    <X size={20} />
                  </button>
                </div>
              ))}

              {storgeMergePDF.length < MAX_FILES && (
                <button
                  type="button"
                  onClick={openFilePicker}
                  className="flex w-full items-center justify-center gap-2 py-2 font-semibold text-red-500 cursor-pointer"
                >
                  <Plus size={20} />
                  Add more
                </button>
              )}
            </div>
          )}

          <input
            type="file"
            className="hidden"
            onChange={handleChange}
            ref={fileInputRef}
            accept="application/pdf"
            multiple
          />
        </div>

        {/* Right side - PDF Preview */}
        <div className="rounded-xl border border-gray-200 p-4">
          <h2 className="mb-4 text-lg font-semibold">PDF Preview</h2>

          <div className="flex min-h-[500px] max-h-[700px] flex-col items-center gap-6 overflow-auto rounded-lg bg-gray-100 p-4">
            {previewError && <p className="text-red-500">{previewError}</p>}

            {isPreviewLoading && !previewError && (
              <p className="text-gray-500">Loading PDF preview...</p>
            )}

            {pdfPreviews.map((document, documentIndex) => (
              <div
                key={`${document.documentName}-${documentIndex}`}
                className="w-full"
              >
                <h3 className="mb-4 text-center font-semibold">
                  {document.documentName}
                </h3>

                <div className="flex flex-col items-center gap-6">
                  {document.pages.map((page) => (
                    <div
                      key={page.pageNumber}
                      className="flex w-full min-w-0 flex-col items-center gap-2"
                    >
                      <p className="text-sm text-gray-500">
                        Page {page.pageNumber}
                      </p>

                      <div
                        ref={(element) => {
                          if (element && !element.hasChildNodes()) {
                            element.appendChild(page.canvas);
                          }
                        }}
                        className="flex w-full min-w-0 justify-center"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={handleMerge}
          disabled={isMerging || storgeMergePDF.length === 0}
          className="px-7 py-2 border border-black bg-red-600 flex justify-center items-center disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer hover:bg-red-400 rounded-md transition-all"
        >
          {isMerging ? "Merging..." : "Merge PDF & Download"}
        </button>
      </div>
    </div>
  );
};

export default MergePDF;
