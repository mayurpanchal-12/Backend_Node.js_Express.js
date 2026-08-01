let http = require('http');

let server = http.createServer((req, resp)=>{
  console.log(req.url);
  console.log(req.method);
  console.log(req.headers);
  
  
});
const port = 3000;
server.listen(port, ()=>{
      console.log(`server is running at http://localhost:${port}`);

})