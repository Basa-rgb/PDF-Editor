import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Components/Common/Navbar";
import Home from "./pages/Home";
import AIAssistant from "./pages/AIAssistant";
import MergePDF from "./pages/Tools/MergePDF";

const App = () => {
  const [file, setFile] = useState(null);
  const [uploadedPDF, setUploadedPDF] = useState(null);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#F5F5FA]">
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <Home
                file={file}
                setFile={setFile}
                uploadedPDF={uploadedPDF}
                setUploadedPDF={setUploadedPDF}
              />
            }
          />

         
          <Route path="/tools/merge" element={<MergePDF />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;