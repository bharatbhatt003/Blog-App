import mongoose from "mongoose";
import { connection } from "next/server";

const connect = async () => {
  try {
    await connection();
  } catch (e) {
    // connection() is only relevant during component rendering
  }

  if (mongoose.connections[0]?.readyState) {
    return;
  }

  try {
    await mongoose.connect(process.env.MONGO);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
    throw new Error("Connection failed!");
  }
};

export default connect;
