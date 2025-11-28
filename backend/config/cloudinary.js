import { v2 as cloudinary } from 'cloudinary';

const connectCloudinary = async () => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,   // ✔ matches .env
    api_key: process.env.CLOUDINARY_API_KEY,         // ✔ matches .env
    api_secret: process.env.CLOUDINARY_API_SECRET    // ✔ matches .env
  });
};

export default connectCloudinary;
