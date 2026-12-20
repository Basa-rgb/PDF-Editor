const cloudinary = require('../config/cloudinary');

// send buffer to cloudinary  and resolved  with stored images

const uploadToCloudinary =(buffer)=>{
    return new Promise((resolve ,reject)=>{
        const stream =cloudinary.uploader.upload_stream(
            {
                folder:"PDF Editor",
                resource_type:'auto'
            },
            (error, result)=>{
                if(error){
                    reject(error)
                }else{
                    resolve(result)
                }
            }
        );

        stream.end(buffer)
    });
}


module.exports =uploadToCloudinary;