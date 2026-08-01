// const fs = require("fs");

/*
fs.writeFile("practice.txt" , "helllo this is practice file " , (error)=>{
  error?"problem":"ok"
});
*/

/*

const http = require("http")
const server = http.createServer((req, resp)=>{
  console.log(req);
  resp.end()
});

PORT = 3000
server.listen(PORT , ()=>{
  console.log("server is listning")
})

*/

/*
const http = require("http")

let server = http.createServer((req, resp)=>{
  console.log("helllo .. request is getted succesfully");
  resp.end();
})

server.listen(3000, ()=>{
  console.log(`server is listining at http://localhost:${3000} `);
  
})

*/

/*
const http = require('http')

const server = http.createServer((req, resp)=>{

  if(req.url=== '/'){
  resp.setHeader('Content-Type' , 'text/html');
  resp.write("<html>")
  resp.write("<tite> first page </title>")
  resp.write("<body> hello.... </body>")
  resp.write("</html>")
  return resp.end();
  } else if(req.url === '/about'){
    resp.setHeader('Content-Type' , 'text/html');
  resp.write("<html>")
  resp.write("<tite> about page </title>")
  resp.write("<body> hello.... </body>")
  resp.write("</html>")
  return resp.end();
  }else{
    resp.setHeader('Content-Type' , 'text/html');
  resp.write("<html>")
  resp.write("<tite> first page </title>")
  resp.write("<body> hello.... else page</body>")
  resp.write("</html>")
  return resp.end();
  }
});

server.listen(3000, ()=>{
  console.log(`server is running is at http://localhost:${3000}`);
  
})

*/


const http = require('http');
const server = http.createServer((req, resp)=>{
  resp.setHeader('Content-Type' , 'text/html');
  resp.write('<html>')
  resp .write(`<form action = "/submit" , method= "post">
         <label for="name">enter your name
          <input type="text" id="name">

          <h4>choose your gender</h4>
          <label for="male">male</label>
          <input type="radio" name="male" id="male" value="male">
          <label for="female">female</label>
          <input type="radio" name="male" id="female" value="female">
         </label>
     <input type= "submit" value= "submit" name= "submit">

       </form>
`);
resp.end()
})


server.listen(3000, ()=>{
  console.log("listining");
  
})
