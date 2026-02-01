const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

dotenv.config();

/* ================= INIT ================= */
const app = express();
app.use(cors());
app.use(express.json());

/* ================= STATIC UPLOADS ================= */
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ================= DB CONNECT ================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

/* ================= ROUTES ================= */

// Admission / Contact form (NORMAL WEB)
app.use("/api/admissions", require("./routes/admission.routes"));

/* ================= ROOT ================= */
app.get("/", (req, res) => {
  res.send("Al Mustafa Academy Backend Running");
});

/* ================= SERVER START ================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});