const {mainForm , formAction , otherUrl} = require('./user')

const http = require('http');

const server = http.createServer((req, resp)=>{

  if(req.url == "/"){
   return mainForm(req, resp)
  }else if(req.url.toLowerCase() === "/submit-button" && req.method === "POST"){
    return formAction(req,resp)
  }else{
    otherUrl(req, resp)
  }

});
const PORT = 3000;

server.listen(PORT , ()=>{
  console.log(`server is running at http://localhost:${PORT}`);
})