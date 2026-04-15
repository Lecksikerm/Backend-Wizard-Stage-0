const express = require("express");
const cors = require("cors");
const classifyRoutes = require("./routes/classifyRoutes");

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "API is live"
    });
});

app.use("/api", classifyRoutes);

app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: "Route not found"
    });
});

module.exports = app;