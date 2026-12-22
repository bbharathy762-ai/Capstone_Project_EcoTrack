const express = require("express");
const router = express.Router();

const {
  getAllReports,
  getReportsByStatus,
  updateReportStatus,
  deleteReport,
  getReportStats
} = require("../controllers/adminController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

router.use(protect, admin);

router.get("/reports", getAllReports);
router.get("/reports/filter", getReportsByStatus);
router.put("/reports/:id/status", updateReportStatus);
router.delete("/reports/:id", deleteReport);
router.get("/stats", getReportStats);

module.exports = router;