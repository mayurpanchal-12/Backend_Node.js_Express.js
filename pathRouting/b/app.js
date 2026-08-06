const express = require("express");
const app = express();

app.use("/about", (req, res) => {
    res.send("About Page");
});

app.use("/", (req, res) => {
    res.send("Home Page");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});