import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import TodoRouter from "./routes/todo.js";
import UserRouter from "./routes/user.js"
import FeedbackRouter from "./routes/feedback.js"

dotenv.config(); // .env file ko load karta hai

const app = express();
console.log("hii mdsfhy")
// middlewares3
app.use(cors());
app.use(express.json());


// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "mydb"
  })
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log("❌ MongoDB Connection Failed:", error);
  });
app.use("/user",UserRouter)

app.use("/todo",TodoRouter)
app.use("/feedback",FeedbackRouter)
// Server Listen
app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on PORT ${process.env.PORT}`);
});
