import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import {
    createJobValidation,
    jobIdValidation,
    updateJobValidation,
} from "../validation/jobValidator.js";
import {
    createJob,
    deleteJob,
    getAllJobs,
    getSingleJob,
    updateJob,
} from "../controllers/job.controller.js";

const router = Router();

router.post("/", authenticate, createJobValidation, createJob);

router.get("/", authenticate, getAllJobs);

router.get("/:id", authenticate, jobIdValidation, getSingleJob);

router.patch("/:id", authenticate, updateJobValidation, updateJob);

router.delete("/:id", authenticate, deleteJob);

export default router;