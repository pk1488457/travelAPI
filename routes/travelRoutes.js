const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  createEntry,
  getEntries,
  updateEntry,
  deleteEntry
} = require("../controllers/travelController");

router.use(authMiddleware);

router.post("/", createEntry);
router.get("/", getEntries);
router.put("/:id", updateEntry);
router.delete("/:id", deleteEntry);

module.exports = router;