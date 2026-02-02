import express from "express";
import productModel from "../models/product.js";
import authMiddleware from "../middlewares/auth.js";

const productRouter = express.Router();

productRouter.post("/create", authMiddleware, async (req, res) => {
  const { Name, price, description, stock } = req.body;

  try {
    if (!Name || !price || !description || !stock) {
      throw new Error("Name, price, description, and stock are required.");
    }

    const product = await productModel.create({
      Name,
      price,
      description,
      stock,
      createdBy: req.user._id,
    });

    res.json({
      message: "Product created successfully",
      data: product,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default productRouter;
