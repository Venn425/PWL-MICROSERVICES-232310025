require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// koneksi MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✓ MongoDB connected"))
    .catch(err => {
        console.error("✗ MongoDB gagal:", err.message);
        process.exit(1);
    });

// routes
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

// test route
app.get("/", (req, res) => {
    res.json({ message: "Server MongoDB jalan" });
});

// start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});