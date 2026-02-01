const express = require("express");
const router = express.Router();
const {
  registerEmail,
} = require("../controllers/public.controller");

router.post("/email-register", registerEmail);

module.exports = router;