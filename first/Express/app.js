//external module 
const express = require("express");

const app = express();

app.use((req, resp , next)=>{
  console.log("1st middleware:-" , req.method);
  next();
});

app.use((req, resp , next)=>{
  console.log("2nd middleware", req.method);
  next()
});

app.use((req, resp , next)=>{
  console.log("3rd middleware",req.method);
  return resp.send("last middileware")
  
})


const PORT = 3001
app.listen(PORT , ()=>{
   console.log('server running at http://localhost:3001');
})
