
import {
  Files,
  Scissors,
  RotateCw,
  FileMinus,
  FileArchive,
  FileImage,
  FilePlus,
  Stamp,
} from "lucide-react";

const PDFTools = ({ uploadedPDF }) => {
  // Available PDF tools
  const tools = [
    {
      id: 1,
      name: "Merge PDF",
      description: "Combine multiple PDF files into one.",
      icon: Files,
    },
    {
      id: 2,
      name: "Split PDF",
      description: "Extract selected pages from a PDF.",
      icon: Scissors,
    },
    {
      id: 3,
      name: "Rotate PDF",
      description: "Rotate PDF pages to the desired direction.",
      icon: RotateCw,
    },
    {
      id: 4,
      name: "Delete Pages",
      description: "Remove unwanted pages from a PDF.",
      icon: FileMinus,
    },
    {
      id: 5,
      name: "Compress PDF",
      description: "Reduce the size of your PDF file.",
      icon: FileArchive,
    },
    {
      id: 6,
      name: "PDF to JPG",
      description: "Convert PDF pages into JPG images.",
      icon: FileImage,
    },
    {
      id: 7,
      name: "JPG to PDF",
      description: "Convert JPG images into a PDF file.",
      icon: FilePlus,
    },
    {
      id: 8,
      name: "Watermark PDF",
      description: "Add a watermark to your PDF pages.",
      icon: Stamp,
    },
  ];

  // Hide tools if no PDF is uploaded
  if (!uploadedPDF) return null;

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex flex-col items-center justify-center pb-4 ">
        <h2 className=" text-2xl md:text-3xl font-bold ">Choose a PDF Tool</h2>
        <p className="text-gray-600  text-sm">Select a tool to get started.</p>
      </div>

      {/* PDF Tools List */}
      <div  className="w-full mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5  ">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <div key={tool.id} className="border border-gray-200 border-dashed p-6 gap-3 flex flex-col justify-center items-center cursor-pointer rounded-lg hover:border-[#E5322D] hover:shadow-lg hover:-translate-y-1 transition">
              <Icon  size={24}/>

              <h3 className="text-lg font-semibold">{tool.name}</h3>

              <p className="text-sm text-gray-500 text-center">{tool.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PDFTools;
