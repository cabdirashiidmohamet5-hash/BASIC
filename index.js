// const express = require('express');
// const app = express();

// app.use(express.json());

// app.get('/', (req, res) => {
//     res.send('Hello from Express!');
// });

// app.use('/users')

// app.post('/users', (req, res) => {
//     const userData=req.body;
  
//     res.send(`User Email created  successfully: ${userData.name}`);
// });

// app.put('/users/:id',(req,res)=>{
// const userData=req.body;
// res.send(`user email updated succesfully : ${userData.name}`)
// })

// app.listen(3000, () => {
//     console.log('Server is running on port 3000');
// });




const express=require('express');
const app=express();
const port=process.env.PORT || 3000;
const userRoutes=require('./routes/users');

app.use(express.json());
app.use('/users',userRoutes);

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
});

