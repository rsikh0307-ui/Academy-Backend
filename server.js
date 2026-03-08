const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const SiteStat = require("./models/SiteStat");
const teacherRoutes = require("./routes/teacher.routes");

dotenv.config();

/* ================= INIT ================= */
const app = express();

/* ================= MIDDLEWARE ================= */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ================= STATIC FILES ================= */
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ================= MONGODB ================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

/* ================= VISITOR COUNTER ================= */
app.use(async (req, res, next) => {
  try {
    if (req.method === "GET") {
      await SiteStat.findOneAndUpdate(
        { name: "visitors" },
        { $inc: { value: 1 } },
        { upsert: true }
      );
    }
    next();
  } catch (err) {
    console.error("Visitor counter error:", err);
    next();
  }
});

/* ================= ROUTES ================= */

// ✅ ADMIN AUTH
app.use("/api/admin", require("./routes/admin.auth.routes"));
app.use("/api/admin", require("./routes/admin.stats.routes"));

// ✅ ADMISSIONS (MySQL based)
app.use("/api/admissions", require("./routes/admission.routes"));

// ✅ LIVE CLASSES
app.use("/api/live-classes", require("./routes/liveClass.routes"));

// ✅ STATS
app.use("/api/stats", require("./routes/stats.routes"));

// ✅ TESTIMONIALS
app.use("/api/testimonials", require("./routes/testimonial.routes"));

// ✅ TEACHERS
app.use("/api/teachers", teacherRoutes);

/* ================= ROOT ================= */
app.get("/", (req, res) => {
  res.send("AL Mustafa Online Academy Backend Running 🚀");
});

/* ================= GLOBAL ERROR HANDLER ================= */
app.use((err, req, res, next) => {
  console.error("Global Error:", err);
  res.status(500).json({ message: "Internal Server Error" });
});

/* ================= SERVER START ================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});