const Donation = require("../models/Donation");

// CREATE DONATION (DONOR)
const createDonation = async (req, res) => {
  try {
    const {
      foodName,
      quantity,
      description,
      location,
      expiryTime,
    } = req.body;

    const donation = await Donation.create({
      donorId: req.user.id,
      foodName,
      quantity,
      description,
      location,
      expiryTime,
    });

    res.status(201).json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL DONATIONS
const getDonations = async (req, res) => {
  try {
    const donations = await Donation.find()
  .populate("donorId", "name email")
  .populate("claimedBy", "name");

    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DONOR'S DONATIONS
const getMyDonations = async (req, res) => {
  try {
    const userId = req.user.id;

    const donations = await Donation.find({
  donorId: userId,
})
  .populate("donorId", "name")
  .populate("claimedBy", "name")
  .sort({ createdAt: -1 });

    res.status(200).json(donations);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Server error",
    });
  }
};

// CLAIM DONATION
const claimDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(
      req.params.id
    );

    if (!donation) {
      return res.status(404).json({
        message: "Donation not found",
      });
    }

    if (donation.status !== "AVAILABLE") {
      return res.status(400).json({
        message: "Already claimed",
      });
    }

    donation.status = "CLAIMED";
    donation.claimedBy = req.user.id;

    await donation.save();

    res.json(donation);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// COMPLETE DONATION
const completeDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(
      req.params.id
    );

    if (!donation) {
      return res.status(404).json({
        message: "Donation not found",
      });
    }

    donation.status = "COMPLETED";

    await donation.save();

    res.json(donation);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// NGO CLAIMS
const getMyClaims = async (req, res) => {
  try {
    const userId = req.user.id;

    const donations = await Donation.find({
  claimedBy: userId
})
  .populate("donorId", "name")
  .populate("claimedBy", "name")
  .sort({ updatedAt: -1 });

    res.json(donations);
  } catch (err) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

const deleteDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({
        message: "Donation not found",
      });
    }

    // Owner check
    if (
      donation.donorId.toString() !== req.user.id
    ) {
      return res.status(403).json({
        message: "Not authorized",
      });
    }

    // Only AVAILABLE donations can be deleted
    if (donation.status !== "AVAILABLE") {
      return res.status(400).json({
        message:
          "Only available donations can be deleted",
      });
    }

    await donation.deleteOne();

    res.json({
      message: "Donation deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createDonation,
  getDonations,
  claimDonation,
  completeDonation,
  getMyDonations,
  getMyClaims,
  deleteDonation
};