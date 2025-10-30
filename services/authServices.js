exports.getAuth = (req, res) => {
  success(res, { message: "Welcome to Auth page" }, "Auth Page");
};

exports.getLogin = (req, res) => {
  success(res, { message: "Welcome to Login page" }, "Login Page");
};

exports.getRegister = (req, res) => {
  success(res, { message: "Welcome to Register page" }, "Register Page");
};

exports.getMe = (req, res) => {
  success(res, { message: "Welcome to Me page" }, "Me Page");
};
