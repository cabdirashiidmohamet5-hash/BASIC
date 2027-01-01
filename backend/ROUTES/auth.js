import express from 'express';
import { logIn, register } from '../CONTROLLER/auth.js';
import { protect } from '../middlewares/auth.js';
import { authorize } from '../middlewares/authorize.js';


const router = express.Router();
router.post('/register',register)
router.post('/login',logIn)

//protected Routes
 

router.get('/profile',protect,async(req,res)=>{
    console.log("req.user",req.user)
    await new Promise(resolve => 
        setTimeout(resolve,5000))
        res.json("protected Routes.")
    })
    

export default router;
