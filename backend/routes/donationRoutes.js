const express = require("express");
const router = express.Router();

const {
  createDonation,
  getDonations,
  claimDonation,
  completeDonation,
  getMyDonations,
  getMyClaims,
  deleteDonation // 🔥 ADD THIS
} = require("../controllers/donationController");

const { protect } = require("../middlewares/middleware");
const { authorizeRoles } = require("../middlewares/roleMiddleware");

// DONOR ONLY
router.post(
  "/",
  protect,
  authorizeRoles("DONOR"),
  createDonation
);

// NGO ONLY (view)
router.get(
  "/",
  protect,
  authorizeRoles("NGO","DONOR"),
  getDonations
);

// NGO ONLY (claim)
router.patch(
  "/claim/:id",
  protect,
  authorizeRoles("NGO"),
  claimDonation
);

// NGO ONLY (complete)
router.put(
  "/complete/:id",
  protect,
  authorizeRoles("NGO"),
  completeDonation
);

router.get(
  "/my-donations",
  protect,
  authorizeRoles("DONOR"),
  getMyDonations
);

router.get(
  "/my-claims",
  protect,
  authorizeRoles("NGO"),
  getMyClaims
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("DONOR"),
  deleteDonation
);
module.exports = router;