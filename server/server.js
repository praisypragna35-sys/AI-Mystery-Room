
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const caseRoutes = require("./routes/caseRoutes");
const app = express();
const PORT = process.env.PORT || 5000;

// Allow communication with our React frontend
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://ai-mystery-room-mu-eight.vercel.app",
    ],
  })
);

app.use(express.json());
app.use("/api/cases", caseRoutes);
app.get("/", (req, res) => {
  res.send("AI Mystery Room API is running!");
});

// Connect to MongoDB and start the server
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

startServer();
