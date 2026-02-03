import express from 'express';
import authMiddleware from '../middlewares/auth.js';
import { addproductToCart, clearCart, getAllProductsCart, removeProductFromCart, updateProductInCart } from '../controllers/cartController.js';

const cartRouter = express.Router();

cartRouter.get('/', authMiddleware, getAllProductsCart);
cartRouter.put('/update/:productId', authMiddleware, updateProductInCart);
cartRouter.post('/addtocart', authMiddleware, addproductToCart);
cartRouter.delete('/remove/:productId', authMiddleware, removeProductFromCart);
cartRouter.delete('/clear', authMiddleware, clearCart);

export default cartRouter;