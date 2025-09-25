// models/Restaurant.js
import mongoose from "mongoose";

const businessSchema = new mongoose.Schema({
  name: { type: String },
  link: { type: String },
  address: { type: String },
  phone: { type: String },
  rating: { type: String },
 
});

const Business = mongoose.model("Data", businessSchema);
export default Business;
