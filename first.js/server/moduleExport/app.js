let http = require("http");

let handleRequest = require("./moduleExport");

let server = http.createServer(handleRequest);

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});