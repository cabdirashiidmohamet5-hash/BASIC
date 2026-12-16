import jwt from "jsonwebtoken";
import User from "../modules/schema.js";

export const protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ message: "no token provided" });
  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    console.log("decoded:", decode);
    req.user = await User.findById(decode.id).select("-password");
     req.user = await User.findById(decode.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }
    next();
  } catch (err) {
    res.status(401).json({ message: "invalid or expired token" });
  }
};
