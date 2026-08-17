let exp = require("express");

let router = exp.Router();

router.get("/data" ,(req,  resp , next)=>{
      resp.send(`
            <form action="/formData/submit" method="post">
            <input type = "text" placeholder="enter your name" name="name">
            <input type = "submit">
            </form>      
          `)
 });

  router.post("/submit" , (req, resp , next)=>{
        resp.send(`${req.body.name}
             <a href = "/">home</a>
          `)          
 })


module.exports = router;