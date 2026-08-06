let http = require("http");

let server = http.createServer((req, resp)=>{
      console.log(`your url is ${req.url}`);
      console.log(`your method is ${req.method}`);
      console.log(`your headers are `);
      console.log(req.headers);
      
      
      
      
});


const port = 3000
server.listen(port , ()=>{
    console.log(`server is running at http://localhost:${port}`);
})