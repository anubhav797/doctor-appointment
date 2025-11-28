import mongoose from "mongoose";

const connectDB = async () => {
  mongoose.connection.on("connected", () => console.log("Database Connected"));

  // Connect directly using the full URL from .env
  await mongoose.connect(process.env.MONGODB_URI);
};

export default connectDB;
