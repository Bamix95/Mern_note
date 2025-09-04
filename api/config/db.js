import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URL) {
      console.error("MONGO_URL is not defined in environment variables.");
      process.exit(1);
    }

    const conn = await mongoose.connect(process.env.MONGO_URL);

    console.log(
      `MongoDB connected: ${conn.connection.host}/${conn.connection.name}`
    );

    mongoose.connection.on("disconnected", () => {
      console.warn("MongoDB disconnected");
    });

    mongoose.connection.on("error", (err) => {
      console.error("MongoDB connection error:", err);
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;
