import { body, param, validationResult } from "express-validator";

const validate = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            message: "Invalid Request",
            errors: errors.array(),
        });
    }
    next();
};

export const createJobValidation = [
    body("company")
        .exists()
        .withMessage("Company name is required")
        .bail()
        .isString()
        .withMessage("Company name must be string")
        .bail()
        .trim()
        .isLength({ min: 2 })
        .withMessage("Company length must be 2 characters long"),
    body("role")
        .exists()
        .withMessage("Role is required")
        .bail()
        .isString()
        .withMessage("Role must be a string")
        .bail()
        .trim()
        .isLength({ min: 3, max: 50 })
        .withMessage("Role must be between 3 - 50 characters"),
    body("status")
        .optional()
        .isIn(["applied", "interview", "offer", "rejected"])
        .withMessage("Invalid status value"),
    body("jobType").optional().isIn(["onsite", "hybrid", "remote"]).withMessage("Invalid job type"),
    body("salary.min")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Minimum salary must be 0 or greater"),
    body("salary.max")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Maximum salary must be 0 or greater"),
    body("salary.currency")
        .optional()
        .isIn(["INR", "USD"])
        .withMessage("Currency must be INR or USD"),
    body("salary.period")
        .optional()
        .isIn(["yearly", "monthly", "hourly"])
        .withMessage("Invalid period"),
    body("jobUrl")
        .exists()
        .withMessage("Url is required")
        .bail()
        .isURL()
        .withMessage("Enter a valid URL"),
    body("description")
        .exists()
        .withMessage("Description is required")
        .bail()
        .isString()
        .withMessage("Description must be a string")
        .bail()
        .trim()
        .isLength({ min: 5 })
        .withMessage("Description must be 5 character long"),
    validate,
];

export const updateJobValidation = [
    param("id").isMongoId().withMessage("Invalid Job ID").bail(),
    body("company")
        .optional()
        .isString()
        .withMessage("Company must be a string")
        .trim()
        .isLength({ min: 2 })
        .withMessage("Company name must be at least 2 characters long"),
    body("role")
        .optional()
        .isString()
        .withMessage("Role must be a string")
        .trim()
        .isLength({ min: 3, max: 50 })
        .withMessage("Role must be between 3 and 50 characters"),
    body("status")
        .optional()
        .isIn(["applied", "interview", "offer", "rejected"])
        .withMessage("Invalid status value"),
    body("jobType").optional().isIn(["onsite", "hybrid", "remote"]).withMessage("Invalid job type"),
    body("salary.min")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Minimum salary must be 0 or greater"),
    body("salary.max")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Maximum salary must be 0 or greater"),
    body("salary.currency")
        .optional()
        .isIn(["INR", "USD"])
        .withMessage("Currency must be INR or USD"),
    body("salary.period")
        .optional()
        .isIn(["yearly", "monthly", "hourly"])
        .withMessage("Invalid salary period"),
    body("jobUrl").optional({ values: "falsy" }).isURL().withMessage("Enter a valid URL"),
    body("description")
        .optional()
        .isString()
        .withMessage("Description must be a string")
        .trim()
        .isLength({ min: 5 })
        .withMessage("Description must be at least 5 characters long"),
    validate,
];

export const jobIdValidation = [
    param("id").isMongoId().withMessage("Invalid Job ID"),
    validate,
];