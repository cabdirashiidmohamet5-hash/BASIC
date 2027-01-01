// const express = require('express');
// const app = express();
// const users=[
//     {
//         name:"abdirashiid",
//         age:20,
//         email:"abdirashiid4@gmail.com"
//     },

//     {
//         name:"said",
//         age:20,
//         email:"said4@gmail.com"
//     }
// ];
// app.use(express.json());

// // ------------------------------------------------------------------------------------------------------------------------------

// //GET

// app.get('/', (req, res) => {
//     // res.json('Hello from Express!');
//     res.json(users);
// });


// // ------------------------------------------------------------------------------------------------------------------------------------

// //POST

// app.post('/users', (req, res) => {
//     const userData=req.body;
//   const newUser={
//     id:users.length +1,
//     name:userData.name
//   }

//   users.push(newUser);
   
//     res.status(201).json(newUser)
// });




// // ---------------------------------------------------------------------------------------------------------------------
// app.get('/users/:id',(req,res)=>{
//     const user=users.find(u => u.id== req.params.id)
//     if(!user) return res.status(404).send('user not found')
//         res.json(user)
// })
// // ------------------------------------------------------------------------------------------------------------------------

// //PUT

// app.put('/users/:id',(req,res)=>{
//     const user=users.find(u=> u.id == req.params.id)
//     if(!user) return res.status(404).send('user not found');
//         user.name = req.body.name;
//     res.json(user)
// })

// app.listen(3000, () => {
//     console.log('Server is running on port 3000');
// });