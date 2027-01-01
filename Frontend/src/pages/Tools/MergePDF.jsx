import axios from "axios";
import { useRef, useState } from "react";
import { FileText, Plus, X } from "lucide-react";
import { useLocation } from "react-router-dom";

const MAX_FILES = 4;

const MergePDF = () => {
  const fileInputRef = useRef(null);
  const [storgeMergePDF, setstorgeMergePDF] = useState([]);

  const getFileKey = (file) => `${file.name}-${file.size}`;

  const openFilePicker = () => fileInputRef.current.click();

  const handleChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    const seenFiles = new Set(storgeMergePDF.map(getFileKey));

    const uniqueFiles = selectedFiles.filter((file) => {
      const fileKey = getFileKey(file);
      if (seenFiles.has(fileKey)) return false;
      seenFiles.add(fileKey);
      return true;
    });

    e.target.value = "";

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
        {
          responseType: "blob",
        },
      );
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.download = "merged.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Merge failed:", error);
      alert("Failed to merge PDFs. Please try again.");
    } finally {
      setIsMerging(false);
    }
  };

  return (
    <div className="py-12 px-4">
      <div className="flex flex-col justify-center items-center text-center">
        <h1 className="font-bold text-2xl md:text-4xl">Merge PDF</h1>
        <p className="pt-2 text-gray-500 text-xs md:text-lg">
          Combine your PDF files into one document
        </p>
      </div>

      <div className="mx-auto max-w-xl py-10">
        <div className="flex items-center gap-4 rounded-xl border border-gray-200 p-4">
          <div className="rounded-lg bg-red-50 p-3 text-red-500">
            <FileText size={28} />
          </div>
          <div>
            <h3 className="font-medium">Your uploaded PDF</h3>
            <p className="text-sm text-gray-500">
              Already uploaded · First document
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border-2 border-dashed border-red-500 p-6">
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
      </div>
      <button
        onClick={handleMerge}
        disabled={isMerging || storgeMergePDF.length === 0}
      >
        {isMerging ? "Merging..." : "Merge PDF"}
      </button>
    </div>
  );
};

export default MergePDF;
