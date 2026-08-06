const  {form , submission} = require('./form')
const http = require('http')

const server = http.createServer((req, resp)=>{

  if(req.url == '/'){
   form(req , resp)
  }else if (req.url === "/submit-button" && req.method === "POST"){
    submission(req, resp)
  }else{
    resp.setHeader("location" , "/")
    resp.statusCode = 302
  }

});

const PORT = 3000;

server.listen(PORT , ()=>{
  console.log(`server is running at http://localhost:${PORT}`);
  
})