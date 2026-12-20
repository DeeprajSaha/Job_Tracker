import express from 'express'
import cookieParser from 'cookie-parser';
import authRoutes from '../routes/auth.route.js'
import jobRoutes from "../routes/job.route.js"

const app = express();

app.use(express.json());
app.use(cookieParser())

app.use("/api/auth",authRoutes)

app.use("/api/job",jobRoutes)

export default app