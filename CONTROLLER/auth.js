import User from "../modules/schema.js";
import { generateToken } from "../utils/generateToken.js";

export const register = async (req, res, next) => {
  let { name, email, password,role } = req.body;

  try {
    email = email.toLowerCase();

    const exists = await User.findOne({ email });

    if (exists) {
      return res.status(400).json({
        message: "Email already in use",
      });
    }

    const user = await User.create({ name, email, password ,role});

    const token = generateToken(user._id);

    res.status(201).json({
      message: "Registration successful",
      token,
    });
  } catch (err) {
    next(err);
  }
};

// ------------------------------------------------------------------------------------------------
// const user = await User.findOne({ email });

// console.log("USER:", user ? "FOUND" : "NOT FOUND");

// if (user) {
//   const isMatch = await user.comparePassword(password);
//   console.log("PASSWORD MATCH:", isMatch);
// }


// export const logIn = async (req, res, next) => {
//   let { email, password } = req.body;
//   try {
//     email = email.toLowerCase();
//     const user = await User.findOne({ email });


//     console.log("USER:", user ? "FOUND" : "NOT FOUND");
//     if (user) {
//   const isMatch = await user.comparePassword(password);
//   console.log("PASSWORD MATCH:", isMatch);
// }


//     if (!user || !(await user.comparePassword(password))) {
//       return res.status(401).json({ message: "invalid email or password" });
//     }
//     console.log("user_info",user);
//     const token = generateToken(user._id);
//     res.json({ message: "Login successful", token});
//   } catch (err) {
//     next(err);
//   }
// };
// -----------------------------------------
export const logIn = async (req, res, next) => {
  let { email, password } = req.body;
  try {
    email = email.toLowerCase();
    const wax = await User.findOne({ email });
    if (!wax) {
      return res.status(401).json({ message: "invalid" });
    }

    const isMatch = await wax.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }
    const token = generateToken(wax._id);
    res.json({ message: "log in success...." ,token});
  } catch (err) {
    next(err);
  }
};
