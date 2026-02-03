import productModel from "../models/product.js";

const createProductController = async (req, res) => {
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
};

const getAllProductsController = async (req, res) => {
  try {
    const products = await productModel.find({});

    res.json({
      message: "Products retrieved successfully",
      data: products,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const getProductByIdController = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await productModel.findById(id);
    if (!product) {
      throw new Error("Product not found");
    }
    res.json({
      message: "Product retrieved successfully",
      data: product,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const editProductController = async (req, res) => {
    const { id } = req.params;
    const { Name, price, description, stock } = req.body;

    try{
        const product = await productModel.findById(id);
        if(!product){
            throw new Error("Product not found");
        }

        product.Name = Name || product.Name;
        product.price = price || product.price;
        product.description = description ||  product.description;
        product.stock = stock || product.stock;

        await product.save();

        res.json({
            message: "Product updated successfully",
            data: product
        });

    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
}

const deleteProductByIdController = async (req, res) => {
    const { id } = req.params;
    try{

        const product = await productModel.findByIdAndDelete(id);
        if(!product){
            throw new Error("Product not found");
        }
        res.json({
            message: "Product deleted successfully",
            data: product
        });

    }catch(err){
        return res.status(500).json({ error: err.message });
    }
}

export { createProductController, getAllProductsController, getProductByIdController , editProductController, deleteProductByIdController};
