const express = require("express");
const router = express.Router();
const homeServices = require("../services/homeService");

// Define your route properly
router.get("/", homeServices.getHome);

// Correct export syntax
module.exports = router;
