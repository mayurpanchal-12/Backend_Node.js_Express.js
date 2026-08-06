 const user=  require('./user')
const http = require('http');

const server = http.createServer(user);
const PORT = 3000;

server.listen(PORT , ()=>{
  console.log(`server is running at http://localhost:${PORT}`);
})