let exp = require("express");
let app = exp();

let path = require("path");
let rootDir = require("./utils/pathUtil")

let hostRouter = require("./routes/hostRouter")
let formRouter = require("./routes/formRouter")
 app.use((req, resp , next)=>{
  console.log(req.url , req.method);
  next();
 });

 app.use(exp.urlencoded({extended:true}))

 app.use(hostRouter);
 app.use("/formData",formRouter)

 app.use((req, resp , next)=>{
     resp.status(404).sendFile(path.join(rootDir, 'views', '404Page.html'))
 })

app.listen(3000 ,()=>{
    
      console.log("Server running on http://localhost:3000");

})