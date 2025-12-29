import express from "express"
import { createTodo, deleteTodo,getTodos ,updateTodo,deleteAllTodos, toggleTodo} from "../controllers/todo.js";
import {auth} from "../middlewares/auth.js"

const router=express.Router();
router.post("/create-todo",auth,createTodo);
router.get("/get-todo",auth,getTodos)
router.delete("/delete-todo/:id",auth,deleteTodo)
router.delete("/delete-all",auth,deleteAllTodos)
router.patch("/update-todo/:id",auth,updateTodo)
router.patch("/toggle-todo/:id",auth,toggleTodo)
export default router;