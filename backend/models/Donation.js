const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
  {
    donorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    foodName: {
      type: String,
      required: true
    },

    quantity: {
      type: String,
      required: true
    },

    description: String,

    location: String,

    expiryTime: {
      type:Date,
      required:true
    },

    status: {
      type: String,
      enum: ["AVAILABLE", "CLAIMED", "COMPLETED"],
      default: "AVAILABLE"
    },

    claimedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Donation", donationSchema);