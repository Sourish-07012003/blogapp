import dotenv from "dotenv";
dotenv.config();
import { v2 as cloudinary } from "cloudinary";

console.log("Checking environment variables:");
console.log("CLOUD_NAME:", process.env.CLOUD_NAME);
console.log("CLOUD_API_KEY:", process.env.CLOUD_API_KEY);
console.log("CLOUD_API_SECRET:", process.env.CLOUD_API_SECRET ? "✅ Loaded" : "❌ Missing");

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

console.log("Testing Cloudinary connection...");
cloudinary.api.ping()
  .then(res => console.log("✅ Cloudinary connected:", res))
  .catch(err => console.error("❌ Cloudinary error:", err.message));
