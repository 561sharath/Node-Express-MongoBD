import express from "express";
import connectDB from "./config/database.js";


const app = express();
app.use(express.json());

import authRouter from "./routes/auth.js";


app.use("/auth", authRouter)

connectDB().then(() => {
  console.log("Database connected successfully");
  app.listen(9090, () => {
    console.log("Server is running on port 9090");
  });
}).catch((err) => {
  console.error("Database connection failed", err);
});