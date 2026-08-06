let handler = require("./handleRequest")

const http = require("http");

let server = http.createServer(handler);


  let PORT = 3000;

       server.listen(PORT,()=>{
         console.log('server running at http://localhost:3000');
       })