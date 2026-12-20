const multer = require('multer');

// storage file in memory
const storage = multer.memoryStorage();

// allows images only
const fileFilter = (req,file,cb)=>{
    if(file.mimetype === 'application/pdf'){
        cb(null,true)
    }else{
        cb(new Error("Only image files are allowed!"))
    }
};


const upload =multer({
    storage,
    fileFilter,
    limits:{
        fileSize:5*1024*1024   //5 mb
    }
})

module.exports =upload

