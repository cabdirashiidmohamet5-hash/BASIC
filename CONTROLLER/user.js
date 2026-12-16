import User from '../modules/schema.js'
import { generateToken } from '../utils/generateToken.js';
export const getAdmin = async (req, res) => {
    
    res.send("Welcome to Admin Dashboard");
};
export const getUser = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

export const getUserInfo = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).send("User not found");
  }

  res.json(user);
};

export const createUser = async (req, res) => {


  const user = new User(req.body);

  const saved = await user.save();

  res.status(201).json(saved);
};

export const userUpdate = async (req, res) => {
  const { id } = req.params;
  try {
    const UpdateUser = await new User.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!UpdateUser) return res.status(404).send("user not found");
    return res.json(UpdateUser);
  } catch (err) {
    res.status(500).send("server error");
  }
};

export const deletedUser=async (req,res)=>{
    const{id}=req.params
    try{
const deletedUser=await User.findByIdAndDelete(id);
if(!deletedUser) {
     res.send(`user with id :${id} deleted`)
   
}
    }
    catch(err){
res.status(500).send("server error");
    }
}

// export const register=async(req,res,next)=>{
  
//   let{name,email,password}=req.body

//   try{
//      email=email.lowerCase();
//      const exists=await User.findOne({email});
//      if(exists) res.status(400).json({message:"email already in use "})
//       const user=await User.create({name,password,email})
//     const token=generateToken(user._Id)
//     res.status(201).json(token);
//   }catch(err){
// next(err);
//   }
// }

