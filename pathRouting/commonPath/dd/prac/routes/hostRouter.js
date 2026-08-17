let exp = require("express");

//core module
let path = require("path");
let rootDir = require("../utils/pathUtil")
let router = exp.Router();

 router.get("/",(req, resp,next)=>{
      resp.sendFile(path.join(rootDir, 'views', 'home.html'))
 });

 module.exports = router;