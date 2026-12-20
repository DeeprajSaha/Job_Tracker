import { Router } from "express";

import { registerValidator, loginValidator } from "../validation/authValidator.js";

import { register, login, logout, refresh, getMe } from "../controllers/auth.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", registerValidator, register);

router.post("/login", loginValidator, login);

router.post("/logout", logout);

router.post("/refresh", refresh);

router.get("/me", authenticate,getMe);

export default router;
