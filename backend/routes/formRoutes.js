const express = require("express");

const router = express.Router();

const {
  submitForm,
  getForms
} = require("../controllers/formController");

const protect = require("../middleware/authMiddleware");

router.post("/", submitForm);

router.get("/", protect, getForms);

module.exports = router;