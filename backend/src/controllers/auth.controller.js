import bcrypt from "bcryptjs";
import userModel from "../models/user.model.js";
import { createAccessToken, createRefreshToken, readRefreshToken } from "../utils/generateToken.js";

// Registration
export const register = async (req, res) => {
    try {
        const { email, name, password } = req.body;

        const isExists = await userModel.findOne({ email });

        if (isExists) {
            return res.status(401).json({
                message: "User already exists",
            });
        }

        const newUser = await userModel.create({
            email,
            name,
            passwordHash: await bcrypt.hash(password, 12),
        });

        const accessToken = createAccessToken({ userId: newUser._id });

        const refreshToken = createRefreshToken({ userId: newUser._id });

        await userModel.findByIdAndUpdate(newUser._id, {
            refreshTokenDB: refreshToken,
        });

        res.cookie("refreshTokenDB", refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: true,
        });

        return res.status(201).json({
            message: "Registration successful. Please log in.",
            data: {
                user: {
                    id: newUser._id,
                    name: newUser.name,
                    email: newUser.email,
                },
                accessToken,
            },
        });
    } catch (error) {
        return res.status(500).json({
            message: "Registratin failed",
            error: error.message,
        });
    }
};

// Login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const isPassword = await bcrypt.compare(password, user.passwordHash);

        if (!isPassword) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const accessToken = createAccessToken({
            userId: user._id,
        });

        const refreshToken = createRefreshToken({
            userId: user._id,
        });

        await userModel.findByIdAndUpdate(user._id, {
            refreshTokenDB: refreshToken,
        });

        res.cookie("refreshTokenDB", refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
        });

        return res.status(200).json({
            message: "Login successful",
            data: {
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                },
                accessToken,
            },
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Login failed",
            error: error.message,
        });
    }
};

export const logout = async (req, res) => {
    try {
        const refreshToken = req.cookies?.refreshTokenDB || req.body?.refreshTokenDB;

        if (refreshToken) {
            await userModel.findOneAndUpdate(
                { refreshTokenDB: refreshToken },
                { $set: { refreshTokenDB: null } }
            );
        }

        res.clearCookie("refreshToken", {
            httpOnly: true,
        });

        return res.status(201).json({
            message: "Logout successful",
        });
    } catch (error) {
        return res.status(500).json({
            message: "Logout failed",
            error: error.message,
        });
    }
};

// 3. Refresh Token (rotates refresh token & issues new access token)
export const refresh = async (req, res) => {
    const refreshToken = req.cookies?.refreshTokenDB;

    if (!refreshToken) {
        return res.status(401).json({
            message: "Refresh token is required",
        });
    }

    try {
        const decoded = readRefreshToken(refreshToken);

        const user = await userModel.findById(decoded.userId);

        if (!user || user.refreshTokenDB !== refreshToken) {
            if (user) {
                await userModel.findByIdAndUpdate(user._id, {
                    refreshTokenDB: null,
                });
            }
            return res.status(401).json({
                message: "Invalid or reuesd refresh token",
            });
        }

        const newAccessTokne = createAccessToken({ userId: user._id });

        const newRefreshToken = createRefreshToken({ userId: user._id });

        await userModel.findByIdAndUpdate(user._id, {
            refreshTokenDB: newRefreshToken,
        });

        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true,
        });

        res.status(200).json({
            message: "Token refreshed successfully",
            data: {
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                },
                newAccessTokne,
            },
        });
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired refresh token",
            error: error.message,
        });
    }
};

// Get Current User (protected by authMiddleware)
export const getMe = async (req, res) => {
    try {
        const user = await userModel
            .findById(req.user.userId)
            .select("-passwordHash -refreshTokenDB");

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        return res.status(200).json({
            message: "User fetched successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch user",
            error: error.message,
        });
    }
};
