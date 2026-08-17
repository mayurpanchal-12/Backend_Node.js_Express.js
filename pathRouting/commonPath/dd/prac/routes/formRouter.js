let exp = require("express");

let router = exp.Router();

let path = require("path")
let rootDir = require("../utils/pathUtil")
router.get("/data" ,(req,  resp , next)=>{
      resp.sendFile(path.join(rootDir, 'views', 'form.html'))
 });

  router.post("/submit" , (req, resp , next)=>{
        resp.sendFile(path.join(rootDir, 'views', 'formSucces.html'))

  });
module.exports = router;