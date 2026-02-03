const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
require("dotenv").config();


const app = express();
app.use(
  cors({
    origin: "*",
    credentials: true
  })
);
connectDB();
const PORT = process.env.PORT || 5000;


app.use(express.json());

// import routes
const menuRoutes = require("./routes/menuRoutes");
const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require("./routes/authRoutes");



// use routes
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/auth", authRoutes);



// test root route
app.get("/", (req, res) => {
  res.send("CanteenFlow Backend is running 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


