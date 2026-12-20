const express = require('express');
const helmet = require('helmet');
const dotenv = require('dotenv');
dotenv.config();

const app =express();
app.use(express.json())
app.use(helmet());

// requring from the router

const pdfRoutes = require("./routes/pdfRoutes")


// test api 
app.get("/",(req, res)=>{
    res.status(200).json({
        success:true,
        message:"PDF Editor is Running"
    })
})


//  test api with route
// app.use((req, res) => {
//     res.status(404).json({
//         success: false,
//         message: "Route not found"
//     });
// });




// mount the routes

app.use("/api/pdf",pdfRoutes);



module.exports=app