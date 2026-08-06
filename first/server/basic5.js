let http = require('http');

let server = http.createServer((req, resp)=>{
  console.log(`this is your url${req.url}`);
  console.log(`this is your method ${req.method}`);

    resp.setHeader('Content-Type', 'text/html')
    resp.write(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Page</title>
</head>
<body>

    <h1>Hello, World!</h1>
    <p>This is a basic HTML page.</p>

</body>
</html>`);
resp.end();
  
  
});

const port = 3000;

server.listen(port , ()=>{
    console.log(`server running at http://localhost:${port}`)

})
    
   
