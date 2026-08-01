// to create server we require http module 
// then create fn that handles request and response
// create server and pass listener fn 
// start server 

let http = require("http");

function listener(req, res){
    console.log(req);  
    res.end("hello");      // send response and end
};  

let server = http.createServer(listener);  //server created

const PORT = 3000  //port number in variable
server.listen(PORT, () => {
  console.log("server start");
});