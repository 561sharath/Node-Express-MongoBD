import mongoose from "mongoose";
const { Schema } = mongoose;

const productSchema = new Schema({
  Name: {
    type: String,
    required: true,
    trim: true,
    maxlength: [100, "Name cannot exceed 100 characters."],
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: [200, "Description cannot exceed 200 characters."],
  },
  price: {
    type: Number,
    required: true,
    min: [0, "Price cannot be negative."],
  },
  category: {
    type: String,
    enum: [
      "Electronics",
      "Books",
      "Clothing",
      "Home",
      "Sports",
      "Beauty",
      "Toys",
      "Automotive",
      "Grocery",
      "Health",
      "Food",
    ],
  },
  brand: {
    type: String,
    trim: true,
    maxlength: [50, "Brand cannot exceed 50 characters."],
  },
  stock: {
    type: Number,
    required: true,
    min: [0, "Stock cannot be negative."],
  },
  ratings: {
    type: Number,
    min: [0, "Ratings cannot be less than 0."],
    max: [5, "Ratings cannot be more than 5."],
  },
    createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
    }
},{
    timestamps: true
});


const productModel = mongoose.model("Product", productSchema);
export default productModel;