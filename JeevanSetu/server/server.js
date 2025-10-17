import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

dotenv.config();

const app = express();

// ✅ Middleware
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// ✅ Connect MongoDB
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Schema
const userSchema = new mongoose.Schema({
  role: { type: String, required: true },
  full_name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  contact_number: String,
  password: { type: String, required: true },
  address: String,
  government_id: String,
  age: Number,
  gender: String,
  blood_type: String,
  license_id: String,
  organization_type: String,
  is_active: { type: Boolean, default: false }, // ✅ Persist donor active state
  inventory: {
    type: Object,
    default: {
      "A+": 0,
      "A-": 0,
      "B+": 0,
      "B-": 0,
      "AB+": 0,
      "AB-": 0,
      "O+": 0,
      "O-": 0,
    },
  },
});

const User = mongoose.model("User", userSchema);

// ✅ LOGIN
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ success: false, message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ success: false, message: "Invalid password" });

    const { password: _, ...userData } = user.toObject();
    res.json({ success: true, message: "Login successful", user: userData });
  } catch (error) {
    console.error("❌ Login error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ REGISTER
app.post("/register", async (req, res) => {
  try {
    const {
      role,
      email,
      password,
      full_name,
      contact_number,
      address,
      age,
      gender,
      blood_type,
      license_id,
      organization_type,
      government_id,
    } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res
        .status(400)
        .json({ success: false, message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      role,
      full_name,
      email,
      password: hashedPassword,
      contact_number,
      address,
      age,
      gender,
      blood_type,
      license_id,
      organization_type,
      government_id,
    });

    await newUser.save();
    res.status(201).json({ success: true, message: "User registered successfully" });
  } catch (error) {
    console.error("❌ Registration error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ UPDATE INVENTORY
app.post("/updateInventory", async (req, res) => {
  try {
    const { email, inventory } = req.body;
    if (!email || !inventory)
      return res.status(400).json({ success: false, message: "Missing data" });

    const updatedUser = await User.findOneAndUpdate(
      { email },
      { $set: { inventory } },
      { new: true }
    ).lean();

    if (!updatedUser)
      return res.status(404).json({ success: false, message: "User not found" });

    console.log("✅ Inventory updated for:", updatedUser.email);
    res.json({
      success: true,
      message: "Inventory updated successfully",
      inventory: updatedUser.inventory,
      user: updatedUser,
    });
  } catch (error) {
    console.error("❌ Update inventory error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ UPDATE ACTIVE STATUS (PERSIST STATUS)
app.put("/update-status/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { is_active } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { is_active },
      { new: true }
    );

    if (!updatedUser)
      return res.status(404).json({ success: false, message: "User not found" });

    res.json({
      success: true,
      message: "Status updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("❌ Error updating status:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});
// ✅ GET ACTIVE DONORS
app.get("/donors/active", async (req, res) => {
  try {
    const activeDonors = await User.find(
      { role: "donor", is_active: true },
      "full_name contact_number age gender blood_type email"
    );

    res.json(activeDonors);
  } catch (error) {
    console.error("❌ Error fetching active donors:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});
// ✅ BLOOD REQUEST MODEL
const bloodRequestSchema = new mongoose.Schema({
  hospital_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  hospital_name: String,
  blood_type: String,
  location: String,
  donation_point: String,
  contact_number: String,
  created_at: { type: Date, default: Date.now },
});

const BloodRequest = mongoose.model("BloodRequest", bloodRequestSchema);

// ✅ POST BLOOD REQUEST
app.post("/request-blood", async (req, res) => {
  try {
    const { hospitalId, bloodType, location, donationPoint } = req.body;

    const hospital = await User.findById(hospitalId);
    if (!hospital)
      return res.status(404).json({ success: false, message: "Hospital not found" });

    const newRequest = new BloodRequest({
      hospital_id: hospitalId,
      hospital_name: hospital.full_name,
      blood_type: bloodType,
      location,
      donation_point: donationPoint,
      contact_number: hospital.contact_number,
    });

    await newRequest.save();
    console.log("✅ New blood request logged:", newRequest);

    res.status(201).json({ success: true, message: "Blood request created" });
  } catch (error) {
    console.error("❌ Error creating blood request:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ GET TOTAL BLOOD INVENTORY
app.get("/getTotalInventory", async (req, res) => {
  try {
    const users = await User.find({ inventory: { $exists: true } });
    const totals = {
      "A+": 0, "A-": 0, "B+": 0, "B-": 0,
      "AB+": 0, "AB-": 0, "O+": 0, "O-": 0,
    };

    users.forEach((user) => {
      Object.keys(totals).forEach((type) => {
        totals[type] += user.inventory?.[type] || 0;
      });
    });

    res.json({ success: true, totals, users });
  } catch (error) {
    console.error("❌ Error fetching total inventory:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ SERVER START
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
