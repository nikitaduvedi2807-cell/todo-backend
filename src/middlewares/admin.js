import jwt from "jsonwebtoken"
import  {User} from "../models/user.js"
import dotenv from "dotenv"
dotenv.config()

export const admin=(req,res,next)=>{
    if(req.user.role!=="admin"){
        return res.status(403).json({message:"Access denied .Admins only"})
    }
    next()
}