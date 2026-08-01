 //external module
 const user=  require('./user')

 //core module
const express =  require('express')
const app = express()

//local module
const http = require('http');

const server = http.createServer(app);
const PORT = 3000;

server.listen(PORT , ()=>{
  console.log(`server is running at http://localhost:${PORT}`);
});

