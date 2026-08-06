const http = require('http');

const server = http.createServer((req, resp) => {

    if (req.url === "/") {
        
        resp.setHeader('Content-Type', 'text/html');

        resp.write('<html>');
        resp.write('<head><title>first page</title></head>');
        resp.write('<body>');
        resp.write('<h1><i><u>node.js learning</u></i></h1>');

        resp.write(`
            <h1>Form</h1>
            <form action="/submit" method="POST">
                <label for="name">Name:</label>
                <input type="text" id="name" name="name" required>
                <br>
                <label for="email">Email:</label>
                <input type="email" id="email" name="email" required>
                <br>
                <button type="submit">Submit</button>
            </form>
        `);

        resp.write('</body>');
        resp.write('</html>');

        return resp.end();

    } else if (req.url.toLowerCase() === "/submit" && req.method === 'POST') {
        // ---- Handle form submission ----
        let body = [];

        req.on('data', chunk => {
            body.push(chunk);
        });

        req.on('end', () => {
            const parsedBody = Buffer.concat(body).toString();
            console.log('Received:', parsedBody);

            resp.setHeader("Location", "/");
            resp.statusCode = 302;
            resp.end();
        });
    }

});

server.listen(3000, () => {
    console.log('server running at http://localhost:3000');
});