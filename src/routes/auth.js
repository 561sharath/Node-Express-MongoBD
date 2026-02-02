import dotenv from "dotenv";
import express from "express";
import validSignUpData from "../utils/validation.js";
import bcrypt from "bcrypt";
import UserModel from "../models/user.js";
import jwt from "jsonwebtoken";

dotenv.config();

const authRouter = express.Router();

authRouter.post("/signup", async (req, res) => {
  try {
    validSignUpData(req.body);

    const { firstName, lastName, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new UserModel({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    await user.save();

    res.json({
      message: "User registered successfully",
      data: { firstName, lastName, email, password: hashedPassword },
    });
  } catch (err) {
    res.json({
      error: err.message,
    });
  }
});

authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.json({
        error: "Email and password are required.",
      });
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      throw new Error("Invalid email or password.");
    }

    const comparePassword = await bcrypt.compare(password, user.password);

    if (comparePassword) {
      const token = await jwt.sign(
        {
          id: user._id,
        },
        process.env.JWT_SCRET,
        { expiresIn: "1d" }
      );

      res.cookie("token", token, {
        expires: new Date(Date.now() + 86400000),
      });

      res.json({
        message: "Login successful."
      });
    }

    if (!comparePassword) {
      throw new Error("Invalid email or password.");
    }
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

export default authRouter;
