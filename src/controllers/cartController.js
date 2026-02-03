import express from "express";
import productModel from "../models/product.js";
import cartModel from "../models/cart.js";

const addproductToCart = async (req, res) => {
  const { productId, quantity = 1 } = req.body;

  try {
    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ message: "Insufficient stock available" });
    }

    //find the user's cart
    let cart = await cartModel.findOne({ user: req.user._id });
    if (!cart) {
      cart = new cartModel({ user: req.user._id, items: [] });
    }

    //check if product already in cart
    const existingItemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId,
    );

    if (existingItemIndex > -1) {
      //update quantity
      const newQuantity = cart.items[existingItemIndex].quantity + quantity;
      if (newQuantity > product.stock) {
        return res
          .status(400)
          .json({ message: "Insufficient stock available" });
      }

      cart.items[existingItemIndex].quantity = newQuantity;
    } else {
      //add new item to cart
      cart.items.push({ product: productId, quantity });
    }

    await cart.save();

    //populate product details in cart items

    cart = await cartModel.findById(cart._id).populate({
      path: "items.product",
      select: "name price stock",
    });

    const totalItems = await cart.getTotalItems();
    const totalPrice = await cart.getTotalPrice();

    res.status(200).json({
      message: "Product added to cart successfully",
      cart: {
        _id: cart._id,
        items: cart.items,
        totalItems,
        totalPrice,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllProductsCart = async (req, res) => {
  try {
    let cart = await cartModel.findOne({ user: req.user._id }).populate({
      path: "items.product",
      select: "Name description price stock",
    });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const totalItems = await cart.getTotalItems();
    const totalPrice = await cart.getTotalPrice();

    res.status(200).json({
      cart: {
        _id: cart._id,
        items: cart.items,
        totalItems,
        totalPrice,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateProductInCart = async (req, res) => {
  const { productId } = req.params;
  const { quantity } = req.body;
  try {
    if (!quantity || quantity < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const cart = await cartModel.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId,
    );
    if (itemIndex === -1) {
      return res.status(404).json({ message: "Product not found in cart" });
    }

    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (quantity > product.stock) {
      return res.status(400).json({ message: "Insufficient stock available" });
    }

    cart.items[itemIndex].quantity = quantity;
    await cart.save();

    const updatedCart = await cartModel.findById(cart._id).populate({
      path: "items.product",
      select: "Name description price stock",
    });

    const totalItems = await updatedCart.getTotalItems();
    const totalPrice = await updatedCart.getTotalPrice();

    res.status(200).json({
      message: "Product quantity updated successfully",
      cart: {
        _id: updatedCart._id,
        items: updatedCart.items,
        totalItems,
        totalPrice,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const removeProductFromCart = async (req, res) => {
  const { productId } = req.params;

  try {
    const cart = await cartModel.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const product = cart.items.find(
      (item) => item.product.toString() === productId,
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found in cart" });
    }

    product.deleteOne();
    await cart.save();

    const updatedCart = await cartModel.findById(cart._id).populate({
        path: "items.product",
        select: "Name description price stock",
    })

    const totalItems = await updatedCart.getTotalItems();
    const totalPrice = await updatedCart.getTotalPrice();

    res.status(200).json({
      message: "Product removed from cart successfully",
      cart: {
        _id: updatedCart._id,
        items: updatedCart.items,
        totalItems,
        totalPrice,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const clearCart = async (req, res) => {
    try{
        const cart = await cartModel.findOne({user: req.user._id});

        if(!cart){
            return res.status(404).json({message: "Cart not found"});
        }

        cart.items = [];
        await cart.save();
        res.status(200).json({message: "Cart cleared successfully"});
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

export { addproductToCart, getAllProductsCart, updateProductInCart, removeProductFromCart, clearCart };
