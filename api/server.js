import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import noteRoutes from "./routes/note.route.js";
import connectDB from "./config/db.js";
import apiLimiter from "./config/apiLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(apiLimiter);
app.use("/api/notes", noteRoutes);

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is Running on Port: ${PORT}`);
    });
  } catch (error) {
    console.log("Server Error", error);
    process.exit(1);
  }
};

startServer();
