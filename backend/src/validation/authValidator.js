import { body, validationResult } from "express-validator";

export const registerValidator = [
    body("name")
        .exists()
        .withMessage("Name is required")
        .bail()
        .isString()
        .withMessage("Name must be a string")
        .trim()
        .isLength({ min: 3, max: 30 })
        .withMessage("Name length must be between 3 to 30 charecters"),
    body("email")
        .exists()
        .withMessage("Email is required")
        .bail()
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address"),
    body("password")
        .exists()
        .withMessage("Password is required")
        .bail()
        .isString()
        .withMessage("Password must be a string")
        .trim()
        .isLength({ min: 6 })
        .withMessage("Password must be 6 charecter long"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Invalid Request",
                errors: errors.array(),
            });
        }

        next();
    },
];

export const loginValidator = [
    body("email")
        .exists()
        .withMessage("Email is required")
        .bail()
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address"),
    body("password")
        .exists()
        .withMessage("Password is required")
        .bail()
        .isString()
        .withMessage("Password must be a string")
        .trim()
        .isLength({ min: 6 })
        .withMessage("Password must be 6 charecter long"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Invalid Request",
                errors: errors.array(),
            });
        }

        next();
    },
];
