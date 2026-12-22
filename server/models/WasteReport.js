
const mongoose = require("mongoose");

const wasteReportSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    // Uploaded waste photo
    photo: {
      type: String,
      default: ""
    },

    // Actual map coordinates
    coordinates: {
      latitude: {
        type: Number,
        default: null
      },
      longitude: {
        type: Number,
        default: null
      }
    },

    status: {
      type: String,
      enum: ["Reported", "In Progress", "Collected"],
      default: "Reported"
    },

    // Track report status changes
    statusHistory: [
      {
        status: {
          type: String,
          enum: ["Reported", "In Progress", "Collected"]
        },
        updatedAt: {
          type: Date,
          default: Date.now
        }
      }
    ],

    // Notification read status
    isNotificationRead: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("WasteReport", wasteReportSchema);
