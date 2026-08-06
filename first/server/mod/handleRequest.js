let form = require("./form");
let home = require("./home");

let handleRequest = (req, resp)=>{

     if(req.url =="/"){
         home(req, resp)
     


   }else if(req.url ==="/submit" && req.method==="POST"){
          form(req, resp)
   }

};


module.exports =handleRequest;
     