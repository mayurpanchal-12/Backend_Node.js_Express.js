let exp = require('express');
let app = exp();
let fs = require('fs');
let hostRouter = exp.Router();

hostRouter.get("/form" ,(req, resp , next)=>{
  
  resp.send(`
          <form action="/form" method="POST">
          <input type="text" placeholder="name" name="user">
          <input type = "submit">
          </form> 
    `)
});

hostRouter.post("/form",(req,resp,next)=>{
  fs.writeFile("usee.txt" ,JSON.stringify(req.body) , (err)=>{
    console.log(err);
    
  });
  
       resp.send(`
        <h1>form submitted</h1>
        <h2>user name is  :
           ${req.body.user}
      <a href = "/"> home </a>
           `)
})


module.exports = hostRouter;