const http = require("http");

let listner = (req, resp)=>{
  console.log(`this is request-url \t ${req.url}
   \n this is request-method \t ${req.method} 
   \n this is request-header \t ${req.headers}
   `  );
   resp.end("hello")
  
};

const server = http.createServer(listner);

const PORT = 3000;

server.listen(PORT , ()=>{
 console.log(`server start at ${PORT}`);
 
})