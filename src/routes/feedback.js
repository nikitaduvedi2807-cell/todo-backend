import express from "express"
import {addfeedback,getFeedback,getfeedbackbyid} from "../controllers/feedback.js"
import { auth } from "../middlewares/auth.js"
import { admin } from "../middlewares/admin.js"


const router=express.Router()
router.post("/post",auth,addfeedback)
router.get("/get",auth,admin,getFeedback)
router.get("/getbyid/:id",auth,admin,getfeedbackbyid)

export default router