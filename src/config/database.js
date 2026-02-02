import mongoose from 'mongoose';
const connectDB = async () => {
  await mongoose.connect('mongodb+srv://sharath:sharathkumar@cluster0.vvl4427.mongodb.net/');
}

export default connectDB;