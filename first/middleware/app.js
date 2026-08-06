
//external module 
const express = require("express");

//local module 

const app = express();

app.use((req, resp , next)=>{
  console.log("1st middleware :- \t" , req.method)
    next();
});

app.use((req, resp , next)=>{
    console.log("2nd middleware:-" , req.method);
    next();        
});

app.use((req,resp, next)=>{
  console.log("3rd middleware");
  return resp.send("exp learning");        
})






  let PORT = 3001;

     app.listen(PORT,()=>{
         console.log('server running at http://localhost:3001');
       });


       // Middleware processes the request and response step by step before sending the final response.

// app.use() is used to register middleware functions.

// Middleware functions execute in the order they are registered (top to bottom).

// Each middleware receives three parameters:
// req  -> request object
// resp  -> response object
// next -> passes control to the next middleware.

// Call next() to execute the next middleware in the stack.

// If a middleware neither calls next() nor sends a response,
// the request will keep waiting (hang).

// A middleware can send the response and stop the request at any stage.

/*
resp.send() sends the response and automatically ends it,
 so there is no need to call resp.end() after resp.send().
 so here we did not have to use resp.write() and resp.end() because resp.send() handles both sending the response and ending it.
 */

 /*
 return is optional. It is used to exit the current middleware
 immediately after sending the response, preventing any remaining
 code in that middleware from executing.
 */