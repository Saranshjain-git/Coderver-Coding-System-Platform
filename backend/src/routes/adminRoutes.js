const express = require("express");

const adminRouter = express.Router();

const adminMiddleware = require("../middleware/adminMiddleware");

const {
    dashboard,
    getAllUsers,
    getAllSubmissions
} = require("../controllers/adminController");

// Dashboard
adminRouter.get(
    "/dashboard",
    adminMiddleware,
    dashboard
);

// Users
adminRouter.get(
    "/users",
    adminMiddleware,
    getAllUsers
);

// Submissions
adminRouter.get(
    "/submissions",
    adminMiddleware,
    getAllSubmissions
);

module.exports = adminRouter;