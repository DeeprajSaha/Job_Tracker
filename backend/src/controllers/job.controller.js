import mongoose from "mongoose";
import jobModel from "../models/job.model.js";

export const createJob = async (req, res) => {
    try {
        const { company, role } = req.body;

        const existingJob = await jobModel
            .findOne({
                user: req.user.userId,
                company: company.trim(),
                role: role.trim(),
            })
            .collation({ locale: "en", strength: 2 });

        if (existingJob) {
            return res.status(409).json({
                message: "You have already applied to this role at this company",
            });
        }

        const newJob = await jobModel.create({
            ...req.body,
            user: req.user.userId,
        });

        return res.status(201).json({
            message: "Job created successfully",
            data: {
                newJob,
            },
        });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            message: "Internal server error",
            error: error.message,
        });
    }
};

export const getAllJobs = async (req, res) => {
    try {
        const { status, jobType, search } = req.query;

        // 1. Always start with the logged-in user's ID so users only see their own jobs
        const filter = {
            user: req.user.userId,
        };

        // 2. Attach optional filters only if the user sent them in the URL
        if (status) {
            filter.status = status;
        }

        if (jobType) {
            filter.jobType = jobType;
        }

        if (search) {
            filter.company = new RegExp(search.trim(), "i");
        }

        // 3. Find matching jobs and sort newest first
        const jobs = await jobModel.find(filter).sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Jobs fetched successfully",
            count: jobs.length,
            data: {
                jobs,
            },
        });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            message: "Internal server error",
            error: error.message,
        });
    }
};

export const getSingleJob = async (req, res) => {
    try {
        const singleJob = await jobModel.findOne({
            _id: req.params.id,
            user: req.user.userId,
        });

        if (!singleJob) {
            return res.status(404).json({
                message: "Job not found",
            });
        }

        res.status(200).json({
            message: "Job fetched successfully",
            data: {
                singleJob,
            },
        });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            message: "Internal server error",
            error: error.message,
        });
    }
};

export const updateJob = async (req, res) => {
    const allowedFields = [
        "company",
        "role",
        "status",
        "jobType",
        "salary",
        "currency",
        "salaryPeriod",
    ];

    try {
        // 1. Check request body
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: "Please provide at least one field to update",
            });
        }

        // 2. Find invalid fields
        const invalidFields = Object.keys(req.body).filter((key) => !allowedFields.includes(key));

        if (invalidFields.length > 0) {
            return res.status(400).json({
                message: "Invalid fields provided",
                invalidFields,
            });
        }

        // 3. Find job and verify ownership
        const gettingJob = await jobModel.findOne({
            _id: req.params.id,
            user: req.user.userId,
        });

        if (!gettingJob) {
            return res.status(404).json({
                message: "Job not found",
            });
        }

        // 4. Extract valid fields
        const providedValidFields = Object.keys(req.body);

        // 5. Modify existing document
        providedValidFields.forEach((key) => {
            gettingJob[key] = req.body[key];
        });

        // 6. Save updated document
        const updatedJob = await gettingJob.save();

        // 7. Return response
        return res.status(200).json({
            message: "Job updated successfully",
            data: updatedJob,
        });
    } catch (error) {
        console.log(error.message);

        return res.status(500).json({
            message: "Internal server error",
            error: error.message,
        });
    }
};

export const deleteJob = async (req, res) => {
    try {
        // 1. Validate job ID
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Job ID",
            });
        }

        // 2. Find and delete job with ownership verification
        const deleteJob = await jobModel.findByIdAndDelete({
            _id: req.params.id,
            user: req.user.userId,
        });

        // 3. Check whether job exists
        if (!deleteJob) {
            return res.status(404).json({
                message: "Job not found",
            });
        }

        // 4. Success response
        return res.status(200).json({
            message: "Job Deleted successfully",
        });
    } catch (error) {
        console.log(error.message);

        return res.status(500).json({
            message: "Internal server error",
            error: error.message,
        });
    }
};
