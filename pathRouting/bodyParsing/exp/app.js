const express = require("express");

const app = express();

// Home route
app.get("/", (req, res) => {
    console.log("Home route");

    res.send(`
        <h1>Home Page</h1>
        <a href="/form">Go to Form</a>
    `);
});

// Form page
app.get("/form", (req, res) => {
    console.log("Form route");

    res.send(`
        <h1>Form Page</h1>

        <form action="/form" method="POST">
            <input 
                type="text" 
                name="username" 
                placeholder="Enter your name"
            >

            <input type="submit" value="Submit">
        </form>
    `);
});

// Middleware to parse HTML form data
app.use(express.urlencoded({ extended: true }));

// Handle submitted form
app.post("/form", (req, res) => {
    console.log("POST /form");
    console.log(req.body);

    res.send(`
        <h1>Form Submitted</h1>
        <p>Username: ${req.body.username}</p>
    `);
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
}); 