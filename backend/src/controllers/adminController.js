const User = require("../models/user");
const Problem = require("../models/problem");
const Submission = require("../models/submission");

// ======================
// Dashboard
// ======================

const dashboard = async (req, res) => {

    try {

        const totalUsers = await User.countDocuments();

        const totalProblems = await Problem.countDocuments();

        const totalSubmissions = await Submission.countDocuments();

        const acceptedSubmissions =
            await Submission.countDocuments({
                status: "Accepted"
            });

        res.status(200).json({

            success: true,

            stats: {

                totalUsers,

                totalProblems,

                totalSubmissions,

                acceptedSubmissions

            }

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

// ======================
// Users
// ======================

const getAllUsers = async (req, res) => {

    try {

        const users = await User.find({})

            .select("-password")

            .sort({

                createdAt: -1

            });

        res.status(200).json({

            success: true,

            users

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

// ======================
// Submissions
// ======================

const getAllSubmissions = async (req, res) => {

    try {

        const submissions = await Submission.find({})

            .populate("userId", "firstName lastName emailId")

            .populate("problemId", "title difficulty")

            .sort({

                createdAt: -1

            });

        res.status(200).json({

            success: true,

            submissions

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

module.exports = {

    dashboard,

    getAllUsers,

    getAllSubmissions

};