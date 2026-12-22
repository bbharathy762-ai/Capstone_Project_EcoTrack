
const express = require("express");
const router = express.Router();

const {
  createReport,
  getMyReports,
  updateMyReport,
  deleteMyReport
} = require("../controllers/reportController");

const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Create report with optional photo
router.post("/", protect, upload.single("photo"), createReport);

router.get("/my-reports", protect, getMyReports);

// Update report with optional photo
router.put("/:id", protect, upload.single("photo"), updateMyReport);

router.delete("/:id", protect, deleteMyReport);

module.exports = router;
