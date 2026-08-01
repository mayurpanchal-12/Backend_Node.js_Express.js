//here we send html page as response on request 
const http = require('http');

const server = http.createServer((req, resp)=>{
  resp.setHeader('Content-Type', 'text/html');
  resp.write('<html>');
  resp.write('<head><title>first page </title></head>')
  resp.write(`<body><h1><i><u>node.js learning</u></i></h1></body> `)
  resp.write('</html>');
  resp.end();
})

const PORT = 3000;
server.listen(PORT, ()=>{
  console.log(`server running at http://localhost:${PORT}`)
})