import dotenv from "dotenv";
import express from "express";
import {
  signupController,
  loginController,
} from "../controllers/authController.js";

dotenv.config();

const authRouter = express.Router();

authRouter.post("/signup", signupController);

authRouter.post("/login", loginController);

export default authRouter;
