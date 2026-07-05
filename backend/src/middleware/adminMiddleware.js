const jwt = require("jsonwebtoken");
const User = require("../models/user");
const redisClient = require("../config/redis");

const adminMiddleware = async (req, res, next) => {
    try {

        const { token } = req.cookies;

        if (!token)
            throw new Error("Login required");

        const payload = jwt.verify(
            token,
            process.env.JWT_KEY
        );

        const user = await User.findById(payload._id);

        if (!user)
            throw new Error("User not found");

        if (user.role !== "admin")
            throw new Error("Admin access required");

        const isBlocked = await redisClient.exists(
            `token:${token}`
        );

        if (isBlocked)
            throw new Error("Session expired");

        req.user = user;

        next();

    }
    catch (err) {

        return res.status(401).json({
            success:false,
            message:err.message
        });

    }
}

module.exports = adminMiddleware;