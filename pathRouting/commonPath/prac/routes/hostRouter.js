let exp = require("express");

let router = exp.Router();

 router.get("/",(req, resp,next)=>{
      resp.send(`
           <h1> home page</h1>
           <a href ="/formData/data" >form </a>
        `)
 });

 module.exports = router;