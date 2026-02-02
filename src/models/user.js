import mongoose from "mongoose";
const { Schema } = mongoose;

const userSchema = new Schema({
    firstName: { 
        type: String,
        minlength: 2,
        maxLength: 30,
        required: true
    },
    lastName: { 
        type: String, 
        minlength: 2,
        maxLength: 30,
        required: true 
    },
    email: { 
        type: String, 
        required: true,
        unique: true
    },
    password: { 
        type: String, 
        required: true,
        minlength: 6
    }
})

const UserModel = mongoose.model('User', userSchema);
export default UserModel;

