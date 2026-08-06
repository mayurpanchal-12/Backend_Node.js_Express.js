const {link , calculator , result} = require('./calCode')
const http = require('http');

const server = http.createServer((req, resp)=>{

console.log(req.method)

  if(req.url == '/'){
    return link(req, resp)

  }else if(req.url.toLowerCase() === "/cal"){
    return calculator(req, resp)

  }else if(req.url.toLowerCase() === "/result" ){
    return result(req, resp)

  }else{
    resp.setHeader("Location" , "/");
    resp.statusCode = 302
    resp.end()
  }

});

const PORT = 3000;
server.listen(PORT, ()=>{
  console.log(`server is running at http://localhost:${PORT}`);
})
