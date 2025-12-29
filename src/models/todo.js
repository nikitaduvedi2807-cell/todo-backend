import mongoose from "mongoose";
import {User} from "../models/user.js"
const todoSchema= new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            trim:true,
            maxlength:50
        },
        completed:{
            type:Boolean,
            default:false
        },
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:User,
            required:true
        }

    },
    {timestamps:true}

)
export const Todo=mongoose.model("todo",todoSchema)