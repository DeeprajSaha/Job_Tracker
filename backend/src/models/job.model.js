import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: true,
            minLength: [2, 'Company name must be at lest 2 characters long'],
        },
        role: {
            type: String,
            required: true,
            minLength: [3, 'Role must be at least 3 characters'],
            maxLength: [50, 'Role cannot exceed 50 characters'],
        },
        status: {
            type: String,
            required: true,
            enum: ['applied', 'interview', 'offer', 'rejected'],
            default: 'applied',
        },
        jobType: {
            type: String,
            required: true,
            enum: ['onsite', 'hybrid', 'remote'],
            default: 'onsite',
        },
        salary: {
            min: { type: Number, min: 0 },
            max: { type: Number, min: 0 },
            currency: {
                type: String,
                enum: ['INR', 'USD'],
                default: 'INR',
            },
            period: {
                type: String,
                enum: ['yearly', 'monthly', 'hourly'],
                default: 'yearly',
            },
        },
        jobUrl: {
            type: String,
        },
        description: {
            type: String,
            required: true,
            minLength: [5, 'Description must be at lest 5 character long'],
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
    },
    { timestamps: true }
);
const jobModel = mongoose.model('job', jobSchema);
export default jobModel;
