import mongoose from "mongoose";
import { Db_name } from "../constants.js";

export const connectDB = async () => {
  try {
    let res = await mongoose.connect(`${process.env.MONGODB_URI}/${Db_name}`);
    if (res) return console.log("Database connected successfully!!");
  } catch (error) {
    return console.log("Monogdb connection failed!",error);
  }
};
