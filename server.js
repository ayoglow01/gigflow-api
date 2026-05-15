require("dotenv").config();

const express = require("express");
const app = express();

const connectDB = require("./config/db");
connectDB();

// middleware
app.use(express.json());

const providerRoutes = require("./routes/providerRoutes");
app.use("/providers", providerRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});