
const express = require("express");

const router = express.Router();

const {
  createProvider,
  getProviders,
  getProvider,
  updateProvider,
  verifyProvider,
  deleteProvider,
} = require("../controllers/providerController");


// for creating
router.post("/", createProvider);


// for getting all
router.get("/", getProviders);


// to get one
router.get("/:id", getProvider);


// for update
router.patch("/:id", updateProvider);


// to verify
router.patch("/:id/verify", verifyProvider);


// to delete
router.delete("/:id", deleteProvider);

module.exports = router;