const TravelEntry = require("../models/TravelEntry");

// Create
exports.createEntry = async (req, res) => {
  try {
    const entry = await TravelEntry.create({
      ...req.body,
      userId: req.user.id
    });

    res.status(201).json(entry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All
exports.getEntries = async (req, res) => {
  try {
    const entries = await TravelEntry.find({
      userId: req.user.id
    }).sort({ travelDate: -1 });

    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update
exports.updateEntry = async (req, res) => {
  try {
    const entry = await TravelEntry.findById(req.params.id);

    if (!entry)
      return res.status(404).json({ message: "Entry not found" });

    if (entry.userId.toString() !== req.user.id)
      return res.status(401).json({ message: "Not authorized" });

    const updated = await TravelEntry.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete
exports.deleteEntry = async (req, res) => {
  try {
    const entry = await TravelEntry.findById(req.params.id);

    if (!entry)
      return res.status(404).json({ message: "Entry not found" });

    await entry.deleteOne();

    res.json({ message: "Entry deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};