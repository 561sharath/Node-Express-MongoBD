import express from "express";
import connectDB from "./config/database.js";
import cookieParser from "cookie-parser";


const app = express();
app.use(cookieParser());
app.use(express.json());

import authRouter from "./routes/auth.js";
import productRouter from "./routes/product.js";
import cartRouter from "./routes/cart.js";


app.use("/auth", authRouter)
app.use("/product", productRouter);
app.use("/cart", cartRouter);


connectDB().then(() => {
  console.log("Database connected successfully");
  app.listen(9090, () => {
    console.log("Server is running on port 9090");
  });
}).catch((err) => {
  console.error("Database connection failed", err);
});