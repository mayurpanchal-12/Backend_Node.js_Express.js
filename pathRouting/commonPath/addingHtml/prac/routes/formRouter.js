let exp = require("express");

let router = exp.Router();

let path = require("path")

router.get("/data" ,(req,  resp , next)=>{
      resp.sendFile(path.join(__dirname , '../' , 'views' , 'form.html'))
 });

  router.post("/submit" , (req, resp , next)=>{
        resp.sendFile(path.join(__dirname , '../' , 'views' , 'formSucces.html'))

  });
module.exports = router;