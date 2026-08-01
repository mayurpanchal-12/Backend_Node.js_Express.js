const http = require('http');

const server = http.createServer((req, resp)=>{
  console.log("this is url \t", req.url, "\n this is methd \t",  req.method , "\n this is header \t" , req.headers  );
})
const PORT = 3000;
server.listen(PORT, ()=>console.log(`server running at http://localhost:${PORT}`))