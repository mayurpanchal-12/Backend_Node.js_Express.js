let exp = require('express');
let app = exp();

let userRouter = exp.Router();

userRouter.get("/",(req, resp , next)=>{
  resp.send(`<h1>welcome to home </h1>
      <a href = "/form"> form </a>
        
    `)
});

module.exports = userRouter;