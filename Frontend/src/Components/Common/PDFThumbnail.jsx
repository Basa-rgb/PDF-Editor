import { useEffect, useRef } from "react";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

// Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

const PDFThumbnail = ({ file }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!file) return;

    const loadPDF = async () => {
      // Read the uploaded PDF
      const arrayBuffer = await file.arrayBuffer();

      // Load PDF using PDF.js
      const pdf = await pdfjsLib.getDocument({
        data: arrayBuffer,
      }).promise;

      // Get the first page
      const page = await pdf.getPage(1);
      // Set thumbnail dimensions
      const viewport = page.getViewport({ scale: 0.5 });

      // Get canvas element
      const canvas = canvasRef.current;

      const context = canvas.getContext("2d");

      // Set canvas dimensions
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      // Render PDF page
      await page.render({
        canvasContext: context,
        viewport: viewport,
      }).promise;
    };

    loadPDF();
  }, [file]);

  return (
    <div className="flex justify-center ">
      <canvas
        ref={canvasRef}
        className="w-40 max-h-52 rounded-lg border border-gray-700 shadow-lg object-contain"
      />
    </div>
  );
};

export default PDFThumbnail;
