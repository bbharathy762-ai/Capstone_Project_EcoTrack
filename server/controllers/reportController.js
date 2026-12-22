
const WasteReport = require("../models/WasteReport");

// CREATE REPORT
exports.createReport = async (req, res) => {
  try {
    const { location, description, latitude, longitude } = req.body;

    if (!location?.trim() || !description?.trim()) {
      return res.status(400).json({
        message: "Location and description are required"
      });
    }

    const coordinates =
      latitude !== undefined &&
      longitude !== undefined &&
      latitude !== "" &&
      longitude !== ""
        ? {
            latitude: Number(latitude),
            longitude: Number(longitude)
          }
        : { latitude: null, longitude: null };

    if (
      (coordinates.latitude !== null &&
        !Number.isFinite(coordinates.latitude)) ||
      (coordinates.longitude !== null &&
        !Number.isFinite(coordinates.longitude))
    ) {
      return res.status(400).json({
        message: "Invalid coordinates"
      });
    }

    const report = await WasteReport.create({
      userId: req.user.id,
      location: location.trim(),
      description: description.trim(),
      photo: req.file ? `/uploads/${req.file.filename}` : "",
      coordinates,
      status: "Reported",
      statusHistory: [
        {
          status: "Reported",
          updatedAt: new Date()
        }
      ],
      isNotificationRead: true
    });

    return res.status(201).json({
      message: "Waste report submitted successfully",
      report
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// GET MY REPORTS
exports.getMyReports = async (req, res) => {
  try {
    const reports = await WasteReport.find({
      userId: req.user.id
    }).sort({ createdAt: -1 });

    return res.json({
      count: reports.length,
      reports
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// EDIT MY REPORT
exports.updateMyReport = async (req, res) => {
  try {
    const { location, description, latitude, longitude } = req.body;

    const report = await WasteReport.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!report) {
      return res.status(404).json({
        message: "Report not found"
      });
    }

    if (report.status !== "Reported") {
      return res.status(403).json({
        message: "Only Reported status reports can be edited"
      });
    }

    if (location !== undefined) {
      if (!location.trim()) {
        return res.status(400).json({
          message: "Location cannot be empty"
        });
      }
      report.location = location.trim();
    }

    if (description !== undefined) {
      if (!description.trim()) {
        return res.status(400).json({
          message: "Description cannot be empty"
        });
      }
      report.description = description.trim();
    }

    if (latitude !== undefined && longitude !== undefined) {
      if (latitude === "" || longitude === "") {
        report.coordinates = {
          latitude: null,
          longitude: null
        };
      } else {
        const lat = Number(latitude);
        const lng = Number(longitude);

        if (
          !Number.isFinite(lat) ||
          !Number.isFinite(lng) ||
          lat < -90 ||
          lat > 90 ||
          lng < -180 ||
          lng > 180
        ) {
          return res.status(400).json({
            message: "Invalid coordinates"
          });
        }

        report.coordinates = {
          latitude: lat,
          longitude: lng
        };
      }
    }

    if (req.file) {
      report.photo = `/uploads/${req.file.filename}`;
    }

    await report.save();

    return res.json({
      message: "Report updated successfully",
      report
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// DELETE MY REPORT
exports.deleteMyReport = async (req, res) => {
  try {
    const report = await WasteReport.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!report) {
      return res.status(404).json({
        message: "Report not found"
      });
    }

    if (report.status !== "Reported") {
      return res.status(403).json({
        message: "Only Reported status reports can be deleted"
      });
    }

    await report.deleteOne();

    return res.json({
      message: "Report deleted successfully"
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// MARK NOTIFICATION AS READ
exports.markNotificationRead = async (req, res) => {
  try {
    const report = await WasteReport.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!report) {
      return res.status(404).json({
        message: "Report not found"
      });
    }

    report.isNotificationRead = true;
    await report.save();

    return res.json({
      message: "Notification marked as read",
      report
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};
