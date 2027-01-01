// import express from 'express';
// import { upload } from '../middlewares/upload';
// import { uploadFile } from '../CONTROLLER/uploadController';
// const router = express.Router();
// router.post('profile-pic',protect,upload.single('file'),uploadFile)
// export default router;


import express from 'express';
import { upload } from '../middlewares/upload.js';
import { uploadFile } from '../CONTROLLER/uploadController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

// router.post('/profile-pic', protect, upload.single('file'), uploadFile);
router.post('/profile-pic', protect, upload.single('file'), uploadFile);
export default router;
