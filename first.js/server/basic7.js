let http = require('http');
let fs = require('fs');
let server = http.createServer((req, resp)=>{
   
    if(req.url === "/"){
       resp.setHeader('Content-Type', 'text/html');
       resp.write('<html>');
       resp.write('<head><title>first page </title></head>')
       resp.write(`<body><h1><i><u>node.js learning</u></i></h1></body> `)

      resp.write(`<h1>Form</h1>
  <form action="/submit" method="POST">
    <label for="name">Name:</label>
    <input type="text" id="name" name="name" required>
    <br>
    <label for="email">Email:</label>
    <input type="email" id="email" name="email" required>
    <br>
    <button type="submit">Submit</button>
  </form>
  `);

       resp.write('</html>');
       return resp.end();
    }else if(req.url === "/about"){
       resp.setHeader('Content-Type', 'text/html');
       resp.write('<html>');
       resp.write('<head><title>About page </title></head>')
       resp.write(`<body><h1><i><u>About node.js learning</u></i></h1></body> `)
        resp.write('</html>')
      
       return resp.end();
    }else if(req.url === "/submit" && req.method === "POST"){
               resp.setHeader('location' , '/');
               fs.writeFileSync('formdata.txt' , 'this is form data');
               resp.statusCode = 302;
               return resp.end();
    }

              });


    server.listen(3000 , ()=>{
        console.log(`server running at http://localhost:3000`)
    })