
let file = require("fs");
let showHome = require("./home");
let form = require("./formops");


let handleRequest = (req, resp)=>{
  
   if(req.url === "/"){
       return showHome(resp);
   }else if(req.url.toLowerCase()=== "/submit" && req.method == "POST"){
      return form(req , resp);    
   }
  
};

module.exports= handleRequest;