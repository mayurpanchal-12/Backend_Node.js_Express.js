const express = require("express");

const hostRouter = express.Router();

hostRouter.get("/host", (req, res) => {
    res.send("<h1>Host Page</h1>");
});

hostRouter.get("/add", (req, res) => {
    res.send("<h1>Add Host Page</h1>");
});

hostRouter.get("/delete", (req, res) => {
    res.send("<h1>Delete Host Page</h1>");
});

hostRouter.get("/profile", (req, res) => {
    res.send("<h1>Host Profile</h1>");
});

module.exports = hostRouter;