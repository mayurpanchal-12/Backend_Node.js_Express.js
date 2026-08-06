let exp = require("express");
let app = exp();

app.use("/",(req, resp , next)=>{
  console.log('inside "/" middleware' , req.method);
  
  resp.send("this is 1st middleware");
});

app.use("/about",(req, resp , next)=>{
  console.log("inside /about middleware" , req.method);
  resp.send("this is /about middleware");
});

app.use("/contact",(req, resp , next)=>{
  console.log("inside /contact middleware" , req.method);
  resp.send("this is /contact middleware");
});

app.listen(3000 ,()=>{
   console.log('server running at http://localhost:3000');
} );


// app.use("/", (req, resp, next))
// Here "/" is the path on which the middleware is registered.
// app.use() matches the beginning of the request path.
// Since every URL starts with "/", it matches all routes.
/*
 Example:
 "/"          -> matches
 "/about"     -> matches
 "/contact"   -> matches
*/
// Express executes middleware in the order they are written (top to bottom).
// When a matching middleware is found, Express executes it.
// If that middleware calls next(), Express moves to the next matching middleware.
// If that middleware sends a response using res.send(), res.end(), etc.,
// the request is completed and Express stops processing further middleware.
// Therefore, because "/" middleware is first and it sends a response,
// /about and /contact middleware will never execute.