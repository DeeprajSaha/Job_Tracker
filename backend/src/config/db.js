import mongoose from "mongoose";
import config from "./config.js";

export const connectDB = async () => {
    try {
        await mongoose.connect(config.MONGO_URI)
        console.log("Mongo DB connected successfully")
    } catch (error) {
        console.log("Error while connecting to DB: ", error.message)
        throw error
    }
}