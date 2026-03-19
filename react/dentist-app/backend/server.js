const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Models
const dentistSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    qualification: { type: String, required: true, trim: true },
    experience: { type: Number, required: true, min: 0 },
    clinicName: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    photo: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

const appointmentSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 0 },
    gender: { type: String, required: true, trim: true },
    appointmentDate: { type: Date, required: true },
    dentistName: { type: String, required: true, trim: true },
    clinicName: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const Dentist = mongoose.model("Dentist", dentistSchema);
const Appointment = mongoose.model("Appointment", appointmentSchema);

async function seedDentistsIfEmpty() {
  const count = await Dentist.countDocuments();
  if (count > 0) return;

  await Dentist.insertMany([
    {
      name: "Dr. Aanya Sharma",
      qualification: "BDS, MDS (Orthodontics)",
      experience: 8,
      clinicName: "SmileCraft Dental",
      address: "12 MG Road",
      location: "Bengaluru",
      photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=60",
    },
    {
      name: "Dr. Rohan Mehta",
      qualification: "BDS (Implantology)",
      experience: 5,
      clinicName: "Pearl Dental Studio",
      address: "221B Lake View Street",
      location: "Hyderabad",
      photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=60",
    },
    {
      name: "Dr. Neha Iyer",
      qualification: "BDS, MDS (Endodontics)",
      experience: 10,
      clinicName: "RootCare Clinic",
      address: "77 Park Avenue",
      location: "Chennai",
      photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=60",
    },
  ]);
}

// Routes
app.get("/api/dentists", async (req, res) => {
  try {
    const dentists = await Dentist.find().sort({ createdAt: -1 });
    return res.json(dentists);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch dentists" });
  }
});

app.post("/api/dentists", async (req, res) => {
  try {
    const dentist = await Dentist.create(req.body);
    return res.status(201).json(dentist);
  } catch (err) {
    if (err?.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: "Failed to create dentist" });
  }
});

app.post("/api/appointments", async (req, res) => {
  try {
    const appointment = await Appointment.create(req.body);
    return res.status(201).json(appointment);
  } catch (err) {
    if (err?.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: "Failed to create appointment" });
  }
});

app.get("/api/appointments", async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    return res.json(appointments);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch appointments" });
  }
});

// Health check
app.get("/", (req, res) => res.send("Dentist API is running"));

const PORT = process.env.PORT || 5000;

// MongoDB connection
const MONGODB_URI = "mongodb://127.0.0.1:27017/dentistDB";

async function start() {
  try {
    await mongoose.connect(MONGODB_URI);

    console.log("Connected to MongoDB:", MONGODB_URI);

    await seedDentistsIfEmpty();

    app.listen(PORT, () => {

      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {

    console.error("Startup error:", err);
    process.exit(1);
  }
}

start();

