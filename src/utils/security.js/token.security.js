import jwt from "jsonwebtoken";
import { findById } from "../../DB/db.service.js";
import { UserModel } from "../../DB/models/user.model.js";

const SECRET = "platformEduSecretKey2025!!"; 


export const generateToken = ({
  payload,
  signature = SECRET,
  options = {},
}) => {
  return jwt.sign(payload, signature, options);
};


export const verifyToken = ({ token, signature = SECRET }) => {
  try {
    return jwt.verify(token, signature);
  } catch (err) {
    throw new Error("Invalid or expired token", { cause: 401 });
  }
};


export const decodedToken = async ({ authorization = "", next }) => {
  const [bearer, token] = authorization?.split(" ") || [];

  if (!token) {
    return next(new Error("Missing or invalid token", { cause: 401 }));
  }

  let decoded;
  try {
    decoded = jwt.verify(token, SECRET);
  } catch (err) {
    return next(new Error("Invalid or expired token", { cause: 401 }));
  }

 
  if (!decoded._id) {
    return next(new Error("Invalid token payload", { cause: 400 }));
  }

 
  const user = await findById({
    model: UserModel,
    id: decoded._id,
  });

  if (!user) {
    return next(new Error("User not found", { cause: 404 }));
  }


  return { user, decoded };
};
