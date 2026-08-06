let http = require("http");
let form = require("./p.js")
const PORT = 3000;


let server = http.createServer(form)


server.listen(PORT , ()=>{
      console.log(`Server running at http://localhost:${PORT}`);

})