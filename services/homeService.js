const { success } = require("../utils/responseHandler");

exports.getHome = (req, res) => {
    success(res,{message: "Welcome to Home Page"}, message = "Home Page");
};