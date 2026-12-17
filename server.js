
const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Hello DevOps! CI/CD Deployment Successful.");
});

app.get("/health", (req, res) => {
    res.status(200).json({ status: "healthy" });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});


//ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAING5H1XAe4ZNP+KPcOAuTvPwvkSLIoFdY2tGv2Icdemy root@ip-172-31-26-71