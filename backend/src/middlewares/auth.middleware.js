import { verifyAccessToken } from "../utils/generateToken.js";

export const authenticate = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // Check Bearer format
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Authentication required",
            });
        }

        // Extract token
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Token missing",
            });
        }

        // Verify token
        const decoded = verifyAccessToken(token);

        // Attach user information to request
        req.user = decoded;

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token",
        });
    }
};
