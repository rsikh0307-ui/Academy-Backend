const mongoose = require("mongoose");

const siteStatSchema = new mongoose.Schema({
  name: { type: String, unique: true },
  value: { type: Number, default: 0 },
});

module.exports = mongoose.model("SiteStat", siteStatSchema);