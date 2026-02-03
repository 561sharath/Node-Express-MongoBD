import mongoose from "mongoose"
const { Schema } = mongoose


const cartItemSchema = new Schema({
    product:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    quantity:{
        type: Number,
        required: true,
        min: 1,
        default: 1
    }
})

const cartSchema = new Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true // each user has only one cart
    },
    items: [cartItemSchema]
},
{
    timestamps: true
})

cartSchema.methods.getTotalItems = function(){
    return this.items.reduce((total, item) => total + item.quantity, 0);
}

cartSchema.methods.getTotalPrice = async function(){
   return this.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
}


const cartModel = mongoose.model("Cart", cartSchema)

export default cartModel