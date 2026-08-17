let exp = require("express");

//core module
let path = require("path");
let router = exp.Router();

 router.get("/",(req, resp,next)=>{
      resp.sendFile(path.join(__dirname, '../' , 'views' , 'home.html'))
 });

 module.exports = router;