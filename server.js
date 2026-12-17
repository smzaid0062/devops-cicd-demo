
const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("This is CI/CD gitub action pipeline.");
});

app.get("/health", (req, res) => {
    res.status(200).json({ status: "healthy" });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});


