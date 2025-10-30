const { success } = require("../utils/responseHandler");

exports.getAbout = (req, res) => {
    success(res, {message: "Welcome to Home Page"}, "About Page");
    };