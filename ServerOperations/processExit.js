const { log } = require("console");
let http = require("http");

let listner = (req, resp)=>{
    log(req);
    process.exit();
    resp.end("hello")  //not print as process.exit(); terminate program immediately
};

let server = http.createServer(listner);

const PORT = 3000;

server.listen(PORT , ()=>{
  log("server start")
})