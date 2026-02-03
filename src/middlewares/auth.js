import jwt from "jsonwebtoken";
import UserModel from "../models/user.js";


const authMiddleware = async (req, res, next) => {

    try{
        const {token} = req.cookies;

        if(!token){
            throw new Error("Unauthorized access, please login");
        }

        const decodeObj = jwt.verify(token, process.env.JWT_SECRET);

        const user = await UserModel.findById(decodeObj.id);

        if(!user){
            throw new Error("Unauthorized access, please login");
        }

        req.user = user;
        next();

    }catch(err){
        return res.status(401).json({error: err.message});
    }

}

export default authMiddleware;