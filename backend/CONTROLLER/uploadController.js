// import { file, success } from "zod";
// import cloudinary from "../utils/cloudinary";

// export const uploadFile=(req,res,next)=>{
//     if(!req.file){
//         return res.status(400).json({message:"no file uploaded"})
//     }
//         const stream=cloudinary.uploader.upload_Stream(
//            { folder:"abdi_uploads",resource_type:"auto"},
//            (error,result)=>{
//             if(error) return next (error);

//             return res.status(201).json({
//                 success:true,
//                 fileUrl:result.secure_Url
//             })
//            }
//         )

//         stream.end(req.file.buffer)
    
// }

// -----------------------------------------------------------------------------------------------

import cloudinary from "../utils/cloudinary.js";

export const uploadFile = (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({
            message: "no file uploaded"
        });
    }

    const stream = cloudinary.uploader.upload_stream(
        {
            folder: "abdi_uploads",
            resource_type: "auto"
        },
        (error, result) => {
            if (error) return next(error);

            return res.status(201).json({
                success: true,
                fileUrl: result.secure_url
            });
        }
    );

    stream.end(req.file.buffer);
};
