const http = require("http");
const fs = require("fs");

const server = http.createServer((req, resp) => {
    console.log("URL:", req.url);
    console.log("Method:", req.method);

    if (req.url === "/" && req.method === "GET") {

        resp.setHeader("Content-Type", "text/html");

        resp.write(`
            <html>
                <head>
                    <title>First Page</title>
                </head>
                <body>
                    <h1><i><u>Node.js Learning</u></i></h1>

                    <h2>Form</h2>

                    <form action="/submit" method="POST">
                        <label>Name:</label>
                        <input type="text" name="name" required>
                        <br><br>

                        <label>Email:</label>
                        <input type="email" name="email" required>
                        <br><br>

                        <button type="submit">Submit</button>
                    </form>
                </body>
            </html>
        `);

        return resp.end();
    }

    if (req.url === "/submit" && req.method === "POST") {

        const buffer = [];

        req.on("data", (chunk) => {
            buffer.push(chunk);
        });

        // req.on("end", () => {

        //     const parsedBody = Buffer.concat(buffer).toString();

        //     console.log("Raw Body:");
        //     console.log(parsedBody);

        //     // Parse form data
        //     const params = new URLSearchParams(parsedBody);

        //     // Convert to normal JavaScript object
        //     const data = Object.fromEntries(params.entries());

        //     console.log("Object:");
        //     console.log(data);

        //     console.log("Name:", data.name);
        //     console.log("Email:", data.email);

        //     fs.writeFile("user.txt", JSON.stringify(data, null, 2), (err) => {

        //         if (err) {
        //             console.log(err);
        //             resp.statusCode = 500;
        //             return resp.end("Error writing file");
        //         }

        //         console.log("File created successfully.");

        //         resp.statusCode = 302;
        //         resp.setHeader("Location", "/");
        //         return resp.end();
        //     });

        // });
req.on("end", () => {
    try {
        const parsedBody = Buffer.concat(buffer).toString();
        console.log("Raw:", parsedBody);
        console.log("111111111111");

        const params = new URLSearchParams(parsedBody);
        console.log("Params created");
        console.log("222222222222");

        const object = Object.fromEntries(params.entries());
        console.log("Object created");
        console.log("333333333333");

        console.log(object);
        console.log("444444444444");
        console.log(object.name);
        console.log(object.email);

    } catch (err) {
        console.error("ERROR:");
        console.error(err);
    }

    resp.statusCode = 302;
    resp.setHeader("Location", "/");
    resp.end();
});
        return;
    }

    resp.statusCode = 404;
    resp.setHeader("Content-Type", "text/plain");
    resp.end("404 - Page Not Found");
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});