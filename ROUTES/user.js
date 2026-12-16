// import {getUser,getUserInfo, createUser, userUpdate, deletedUser, getAdmin, register,} from '../CONTROLLER/user.js'
// import express from 'express'
// const router=express.Router();
// router.get('/admin',getAdmin)
// router.get('/',getUser);
// router.get('/users/:id',getUserInfo);
// router.post('/create',createUser);
// router.put('/update/:id',userUpdate);
// router.put('/delete/:id',deletedUser);
// router.post('/register',register)


// export default router;


import {
    getUser,
    getUserInfo,
    createUser,
    userUpdate,
    deletedUser,
    getAdmin,
} from '../CONTROLLER/user.js';

import express from 'express';

const router = express.Router();

router.get('/admin', getAdmin);
router.get('/', getUser);
router.get('/users/:id', getUserInfo);

router.post('/create', createUser);
// router.post('/register', register);

router.put('/update/:id', userUpdate);
router.delete('/delete/:id', deletedUser);

export default router;
