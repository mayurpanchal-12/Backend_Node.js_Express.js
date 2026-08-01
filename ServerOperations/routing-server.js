const http = require('http');

const server = http.createServer((req, resp) => {

  resp.setHeader('Content-Type', 'text/html');

  if (req.url === "/") {
    resp.end(`
      <html>
        <h1>This is Home Page</h1>
      </html>
    `);

  } else if (req.url.toLowerCase() === "/about") {
    resp.end(`
      <html>
        <h1>This is About Page</h1>
      </html>
    `);

  } else if (req.url.toLowerCase() === "/contact") {
    resp.end(`
      <html>
        <h1>This is Contact Page</h1>
      </html>
    `);

  } else {
    resp.statusCode = 404;
    resp.end(`
      <html>
        <h1>404 - Page Not Found</h1>
      </html>
    `);
  }

});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`server starts at http://localhost:${PORT}`);
});