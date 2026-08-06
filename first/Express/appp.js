let exp = require("express");
let app = exp();

app.use((req, resp , next)=>{
  console.log("1st middleware:-" , req.method);
  next();
});
app.use((req, resp , next)=>{
  console.log("2nd middleware");
  next();
});

app.use((req, resp , next)=>{
  resp.send("this is 3rd middleware")
});

app.listen(3000 ,()=>{
   console.log('server running at http://localhost:3000');
} )