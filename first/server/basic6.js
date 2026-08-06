let http = require('http');

let server = http.createServer((req, resp)=>{
     if(req.url === '/'){
        resp.setHeader('Content-Type', 'text/html');
        resp.write('<html>');
        resp.write('<head><title>first page </title></head>')
        resp.write(`<body><h1><i><u>node.js learning</u></i></h1></body> `)
        resp.write('</html>');
        resp.end();
     }
     else if(req.url === '/about'){
        resp.setHeader('Content-Type', 'text/html');
        resp.write('<html>');
        resp.write('<head><title>About page </title></head>')
        resp.write(`<body><h1><i><u>About node.js learning</u></i></h1></body> `)
        resp.write('</html>');
        resp.end();
     }
     else{
        resp.setHeader('Content-Type', 'text/html');
        resp.write('<html>');
        resp.write('<head><title>404 page </title></head>')
        resp.write(`<body><h1><i><u>404 page not found</u></i></h1></body> `)
        resp.write('</html>');
        resp.end();
     }
});

const port = 3000;
server.listen(port , ()=>{
    console.log(`server running at http://localhost:${port}`)

})