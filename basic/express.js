// const express = require('express');
// const app = express();


// app.use(express.json());

// //GET

// app.get('/', (req, res) => {
//     res.json('Hello from Express!');
   
// });

// //POST

// app.post('/users', (req, res) => {
//     const userData=req.body;
//     res.send(`User Email created  successfully: ${userData.email}`); 
// });

// //PUT
// app.put('/users/:id',(req,res)=>{
//     const userId=req.params.id;
//     const userData=req.body;
//     res.send(`user:${userId} updated with email :${userData.email}`)
// })

// //DELETE

// app.delete('/users/:id', (req, res) => {

//     const studentId = req.params.id;
    
//     res.send(`Student ${studentId} deleted successfully`);

// });

// app.listen(3000, () => {
//     console.log('Server is running on port 3000');
// });