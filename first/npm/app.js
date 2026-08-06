
const http = require("http");

let server = http.createServer((req, resp)=>{
  console.log(req.method);
  
});


  let PORT = 3001;

       server.listen(PORT,()=>{
         console.log('server running at http://localhost:300');
       })