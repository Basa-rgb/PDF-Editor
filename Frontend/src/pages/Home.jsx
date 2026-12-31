import Hero from "../Components/Home/Hero";
import PDFTools from "../Components/Home/PDFTools";

const Home = ({ file, setFile, uploadedPDF, setUploadedPDF }) => {
  return (
    <>
      <Hero
        file={file}
        setFile={setFile}
        uploadedPDF={uploadedPDF}
        setUploadedPDF={setUploadedPDF}
      />
      <PDFTools uploadedPDF={uploadedPDF} />
    </>
  );
};

export default Home;