import { useState } from "react";
import Hero from "../Components/Home/Hero";
import PDFTools from "../Components/Home/PDFTools";

const Home = () => {

   const [uploadedPDF, setUploadedPDF] = useState(null);
  return (
    <>
      <Hero  setUploadedPDF={setUploadedPDF}/>
      <PDFTools  uploadedPDF={uploadedPDF}/>
    </>
  );
};

export default Home;
