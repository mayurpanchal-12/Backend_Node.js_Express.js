let home = require("./home")
let submit = require("./submit")

let form = (req, resp)=>{
      if(req.url =="/"){
             home( resp)
      }else if(req.url =="/submit" && req.method==="POST"){
            submit(req,resp);
              }
};

module.exports=form;