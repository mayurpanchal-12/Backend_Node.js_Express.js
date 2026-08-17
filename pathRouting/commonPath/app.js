const express = require("express");
const app = express();

const hostRouter = require("./routes/hostRouter");

app.use("/host", hostRouter);


app.use((req, res) => {
    res.status(404).send("<h1>404 - Page Not Found</h1>");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});