const express = require("express");
const router = express.Router();
const aboutService = require("../services/aboutService");

// Define your route properly
router.get("/", aboutService.getAbout);


// Correct export syntax
module.exports = router;
