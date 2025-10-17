// models/BloodInventory.js
import mongoose from "mongoose";

const bloodInventorySchema = new mongoose.Schema({
  hospital_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  blood_stock: {
    "A+": { type: Number, default: 0 },
    "A-": { type: Number, default: 0 },
    "B+": { type: Number, default: 0 },
    "B-": { type: Number, default: 0 },
    "AB+": { type: Number, default: 0 },
    "AB-": { type: Number, default: 0 },
    "O+": { type: Number, default: 0 },
    "O-": { type: Number, default: 0 },
  },
  last_updated: { type: Date, default: Date.now },
});

export default mongoose.model("BloodInventory", bloodInventorySchema);
