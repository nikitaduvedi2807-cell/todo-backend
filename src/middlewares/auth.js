import jwt from "jsonwebtoken"
import  {User} from "../models/user.js"
import dotenv from "dotenv"
dotenv.config()

export const auth=async(req,res,next)=>{
    console.log("api hit")
    try{
        const token=req.headers.authorization?.split(" ")[1]   //authorization:["Bearer",[Token]][1]
        if(!token){
            return res.status(404).json({message:"Authentication required"})
        }
//console.log(process.env.JWT_SECRET,"===screat   ")
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        console.log(decoded,"===decoded")

        const user=await User.findById(decoded.id)
        console.log("=====decode",decoded)
        if(!user){
            return res.status(401).json({message:"invalid token"})
        }
        req.user=user  // isme jo user hai use controllers se pass bhej rhe hai
        next()
    }catch(error){
        return res.status(401).json({message:error.message})
    }
}