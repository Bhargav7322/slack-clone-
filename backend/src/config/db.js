import mongoose from "mongoose";
import { Env } from "../config/env.js";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(Env.MONGO_URL);
    console.log("Mongo connected successfully",conn.connection.host);
  } catch (error) {
    console.log("Error connecting to MongoDB:", error);
    process.exit(1);
    //1 error
    //0 success
  }
};
