import express from "express";
import authMiddleware from "../middlewares/auth.js";
import {createProductController, deleteProductByIdController, editProductController, getAllProductsController, getProductByIdController } from "../controllers/productController.js";

const productRouter = express.Router();

productRouter.get("/", authMiddleware, getAllProductsController)
productRouter.get("/:id", authMiddleware, getProductByIdController);

productRouter.post("/create", authMiddleware, createProductController);

productRouter.put("/update/:id", authMiddleware, editProductController);

productRouter.delete("/delete/:id", authMiddleware,deleteProductByIdController)

export default productRouter;
