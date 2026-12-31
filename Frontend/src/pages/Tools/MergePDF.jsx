import { useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { FileText, Plus } from "lucide-react";

const MergePDF = () => {
  const location = useLocation();
  const pdfId = location.state?.pdfId;

  const fileInputRef = useRef(null);
  const [storgeMergePDF, setstorgeMergePDF] = useState([]);

  // function handleChange
  const handleChange = (e) => {
    const selectedFiles = Array.from(e.target.files);

    // duplicate files detection
    const seenFiles = new Set();
    const uniqueFiles = selectedFiles.filter((selectedFile) => {
      const fileKey = `${selectedFile.name}-${selectedFile.size}`;
      const alreadyStored = storgeMergePDF.some(
        (existingFile) =>
          existingFile.name === selectedFile.name &&
          existingFile.size === selectedFile.size,
      );

      if (alreadyStored || seenFiles.has(fileKey)) {
        return false;
      }
      seenFiles.add(fileKey);

      return true;
    });

    if (storgeMergePDF.length + uniqueFiles.length > 4) {
      alert("You can add a maximum of 4 additional PDFs.");
      e.target.value = "";
      return;
    }

    setstorgeMergePDF((prevFiles) => [...prevFiles, ...uniqueFiles]);

    if (uniqueFiles.length < selectedFiles.length) {
      alert("Duplicate PDF detected!");
    }

    // Allow selecting the same file again later
    e.target.value = "";
  };

  return (
    <div className="py-12 px-4">
      {/* Header section */}
      <div className="flex flex-col justify-center items-center text-center">
        <h1 className="font-bold text-2xl md:text-4xl">Merge PDF</h1>

        <p className="pt-2 text-gray-500 text-xs md:text-lg">
          Combine your PDF files into one document
        </p>
      </div>

      <div className="mx-auto max-w-xl py-10">
        {/* Previously uploaded PDF */}
        {/* <h2 className="font-semibold text-lg mb-4">
          Files to merge
        </h2> */}

        <div className="flex items-center gap-4 rounded-xl border border-gray-200 p-4 ">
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

        {/* Add more PDF files */}
        <div
          className="mt-6 flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-red-500 p-10 cursor-pointer"
          onClick={() => fileInputRef.current.click()}
        >
          <Plus size={30} className="text-gray-500" />

          <h3 className="font-semibold">Add more PDF files</h3>

          <p className="text-sm text-gray-500">
            Select additional PDF files to merge
          </p>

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
    </div>
  );
};

export default MergePDF;
