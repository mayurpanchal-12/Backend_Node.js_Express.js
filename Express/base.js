const express = require('express');
const app = express();

// This is a basic Express app which simplifies Node.js server creation

// app.use() works as middleware
// next() passes execution to the next middleware

// resp.send() sends response data directly
// No need to use res.setHeader(), res.write(), or res.end()

// No need to create http server manually
// app.listen() starts the server

app.use((req, resp, next) => {
  console.log(req.url, req.method);
  next();
});

app.use((req, resp, next) => {
  console.log(req.url, req.method);
  resp.send("<h1><i>This is Express page</i></h1>");
});

app.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});
