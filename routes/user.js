/**
 * =======================================
 * 🧑‍💻 USER ROUTES
 * =======================================
 * This file defines all routes related to user operations,
 * including signup, login, fetching, updating, and retrieving users.
 * It uses Express Router to handle routes cleanly.
 */

const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// 🧩 Importing custom services and response utilities
const userService = require("../services/userService");
const { success, error } = require("../utils/responseHandler");

/* 
=======================================
     🧑‍💻 CREATE USER (SIGN UP)
=======================================
*/

/**
 * @route POST /api/users/create
 * @description Creates a new user in the database after hashing the password
 * @param {Object} req.body - { name, email, password }
 * @returns {JSON} 201 - User created successfully
 * @returns {JSON} 400 - User already exists or invalid input
 * @returns {JSON} 500 - Internal server error
 */
router.post("/create", async (req, res) => {
  const data = req.body; // Extract data from request body
  const { email, password } = data; // Destructure the required fields

  try {
    // 🛡️ Validate input
    if (!email || !password) {
      return error(res, "Email and password are required", 400);
    }

    // 🔍 Check if user already exists in the database
    const existingUser = await userService.getUserByEmail(email);
    if (existingUser) {
      return error(res, "User with this email already exists", 400);
    }

    // 🔐 Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // 🧩 Create the user in the database
    const user = await userService.createUser({
      ...data,
      password: hashedPassword,
    });

    // ✅ Send a success response with the created user data
    return success(res, user, "User created successfully", 201);
  } catch (err) {
    // ⚠️ Catch unexpected errors
    console.error("Error creating user:", err);
    error(res, err.message, 500);
  }
});

/* 
=======================================
     🔑 USER LOGIN
=======================================
*/

/**
 * @route POST /api/users/login
 * @description Authenticates a user and returns a JWT token
 * @param {Object} req.body - { email, password }
 * @returns {JSON} 200 - JWT token on success
 * @returns {JSON} 400 - Invalid credentials or user not found
 */
router.post("/login", async (req, res) => {
  const data = req.body;
  const { email, password } = data;

  try {
    // 🔍 Check if user exists
    const user = await userService.getUserByEmail(email);
    if (!user) {
      return error(res, "User not found", 400);
    }

    // 🔑 Compare plain password with hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return error(res, "Invalid credentials", 400);
    }

    // 🪪 Generate JWT token for authentication
    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      process.env.JWT_SECRET, // Secret key from .env file
      {
        expiresIn: "1h", // Token expires after 1 hour
      }
    );

    // ✅ Send token in response
    success(res, { token }, "Login successful", 200);
  } catch (err) {
    console.error("Error logging in:", err);
    error(res, err.message, 500);
  }
});

/* 
=======================================
     🔍 FETCH USER BY ID
=======================================
*/

/**
 * @route GET /api/users/id/:id
 * @description Fetches a user by their MongoDB ID
 * @param {String} id - User ID from request params
 * @returns {JSON} 200 - User data
 * @returns {JSON} 404 - User not found
 * @returns {JSON} 400 - Invalid ID or other error
 */
router.get("/id/:id", async (req, res) => {
  const id = req.params.id; // Extract user ID from URL

  try {
    const user = await userService.getUserById(id); // Fetch user from DB

    if (user) {
      return success(res, user, "User found successfully", 200);
    } else {
      return error(res, "User not found", 404);
    }
  } catch (err) {
    console.error("Error fetching user by ID:", err);
    error(res, "Invalid user ID or internal error", 400);
  }
});

/* 
=======================================
     📧 FETCH USER BY EMAIL
=======================================
*/

/**
 * @route GET /api/users/email/:email
 * @description Fetches a user by email
 * @param {String} email - Email from request params
 * @returns {JSON} 200 - User data
 * @returns {JSON} 404 - User not found
 */
router.get("/email/:email", async (req, res) => {
  const email = req.params.email;

  try {
    const user = await userService.getUserByEmail(email);

    if (user) {
      return success(res, user, "User found successfully", 200);
    } else {
      return error(res, "User not found", 404);
    }
  } catch (err) {
    console.error("Error fetching user by email:", err);
    error(res, "Internal server error", 500);
  }
});

/* 
=======================================
     📜 GET ALL USERS
=======================================
*/

/**
 * @route GET /api/users
 * @description Retrieves all users from the database
 * @returns {JSON} 200 - List of users
 * @returns {JSON} 500 - Internal server error
 */
router.get("/", async (req, res) => {
  try {
    const users = await userService.getAllUsers(); // Fetch all users
    success(res, users, "Users retrieved successfully", 200);
  } catch (err) {
    console.error("Error fetching all users:", err);
    error(res, "Internal server error", 500);
  }
});

/* 
=======================================
     🛠️ UPDATE USER BY ID
=======================================
*/

/**
 * @route PUT /api/users/update/:id
 * @description Updates an existing user in the database
 * @param {String} id - User ID from params
 * @param {Object} req.body - Updated data fields
 * @returns {JSON} 200 - User updated successfully
 * @returns {JSON} 404 - User not found
 */
router.put("/update/:id", async (req, res) => {
  const { id } = req.params; // Extract ID
  const data = req.body; // Extract update fields from request body

  try {
    const updatedUser = await userService.updateUser(id, data); // Perform update

    if (updatedUser) {
      return success(res, updatedUser, "User updated successfully", 200);
    } else {
      return error(res, "User not found", 404);
    }
  } catch (err) {
    console.error("Error updating user:", err);
    error(res, "Internal server error while updating user", 500);
  }
});

/* 
=======================================
     🧾 EXPORT ROUTER
=======================================
*/
module.exports = router;
