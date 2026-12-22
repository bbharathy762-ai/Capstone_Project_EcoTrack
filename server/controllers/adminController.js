
const WasteReport = require("../models/WasteReport");

// GET ALL REPORTS
exports.getAllReports = async (req, res) => {
  try {
    const reports = await WasteReport.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    res.json({ count: reports.length, reports });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// FILTER REPORTS BY STATUS
exports.getReportsByStatus = async (req, res) => {
  try {
    const { status } = req.query;

    const allowedStatuses = ["Reported", "In Progress", "Collected"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const reports = await WasteReport.find({ status })
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    res.json({ count: reports.length, reports });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE REPORT STATUS + TIMELINE + NOTIFICATION
exports.updateReportStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["Reported", "In Progress", "Collected"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const report = await WasteReport.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    // Update only when the status actually changes
    if (report.status !== status) {
      report.status = status;

      // Add status to tracking timeline
      if (!report.statusHistory) {
        report.statusHistory = [];
      }

      report.statusHistory.push({
        status,
        updatedAt: new Date()
      });

      // Notify the report owner
      report.isNotificationRead = false;

      await report.save();
    }

    res.json({
      message: "Report status updated successfully",
      report
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE REPORT
exports.deleteReport = async (req, res) => {
  try {
    const report = await WasteReport.findByIdAndDelete(req.params.id);

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.json({ message: "Report deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// STATUS-WISE COUNTS
exports.getReportStats = async (req, res) => {
  try {
    const stats = await WasteReport.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({ stats });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
