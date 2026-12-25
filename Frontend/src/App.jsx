import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Components/Common/Navbar";
import Home from "./pages/Home";
import Tools from "./pages/Tools";
import AIAssistant from "./pages/AIAssistant";

const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#F5F5FA]">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;