const mongoose = require("mongoose");


const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://canteenadmin:Canteen%40123@canteenflow-cluster1.6omus0t.mongodb.net/canteen-flow2"
    );
    console.log("MongoDB connected successfully ✅");
  } catch (error) {
    console.error("MongoDB connection failed ❌", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
