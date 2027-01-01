// const express=require('express');
// const { getPosts } = require('../CONTROLLER/posts');
// const posts=express.Router();

// posts.get('/',getPosts)

// module.exports=posts;


import express from 'express';

import  { getPosts,getUserInfo} from '../CONTROLLER/posts.js' ;


const posts = express.Router();

posts.get('/', getPosts);
posts.get('/users/:id',getUserInfo)

export default posts