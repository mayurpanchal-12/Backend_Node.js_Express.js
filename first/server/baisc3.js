let http = require("http");

let server = http.createServer((req, res)=>{
  console.log(req);
  process.exit();
});

const port = 3000
server.listen(port , ()=>{
  console.log(`server is running at http://localhost:${port}`);
  
})