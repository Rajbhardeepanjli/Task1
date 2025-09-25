// server.js
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import placeRoutes from './routes/placeRoutes.js'
import cors from "cors";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/data", placeRoutes);

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on ${process.env.PORT || 3000}`);
});
