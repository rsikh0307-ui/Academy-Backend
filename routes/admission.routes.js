const express = require("express");
const multer = require("multer");

const router = express.Router();

const ctrl = require("../controllers/admission.controller");

const storage = multer.diskStorage({
  destination: "uploads",
  filename: (_, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post("/", upload.single("slip"), ctrl.createAdmission);
router.get("/", ctrl.getAdmissions);
router.put("/:id/status", ctrl.updateStatus);

module.exports = router;