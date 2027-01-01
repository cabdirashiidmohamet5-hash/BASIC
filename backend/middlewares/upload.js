import multer from "multer";
import User from "../modules/schema.js";
const storage=multer.memoryStorage();




export const upload=multer({
    storage,
    limits:{fileSize:10*1024*1024} //10mb
})
