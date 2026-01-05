const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());

// Routes
const authRouter = require("./routes/auth.router.js");   
const movieRouter = require("./routes/movie.router.js");
const userRouter = require("./routes/user.router.js");

app.use("/api/auth", authRouter);
app.use("/api/movies", movieRouter);
app.use("/api/users", userRouter);

// Root route
app.get("/", (req, res) => {
  res.send("API is running");
});

// MongoDB connection
mongoose.connect(process.env.mongo_url)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MONGODB Error:", err));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
