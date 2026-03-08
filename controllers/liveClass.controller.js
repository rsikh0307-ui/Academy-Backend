const LiveClass = require("../models/LiveClass");

// ================= CREATE =================

exports.createLiveClass = async (req, res) => {
  try {

    const liveClass = await LiveClass.create(req.body);

    res.json(liveClass);

  } catch (err) {
    res.status(500).json({ message: "Create failed" });
  }
};


// ================= GET ALL =================

exports.getLiveClasses = async (req, res) => {
  try {

    const classes = await LiveClass.find().sort({ scheduledAt: 1 });

    res.json(classes);

  } catch (err) {
    res.status(500).json({ message: "Fetch failed" });
  }
};


// ================= UPDATE =================

exports.updateLiveClass = async (req, res) => {
  try {

    const updated = await LiveClass.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
};


// ================= DELETE =================

exports.deleteLiveClass = async (req, res) => {
  try {

    await LiveClass.findByIdAndDelete(req.params.id);

    res.json({ message: "Deleted" });

  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
};