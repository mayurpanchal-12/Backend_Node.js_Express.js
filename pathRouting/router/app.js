let exp = require('express');
let app = exp();

let userRouter = require("./routes/userRouter");
let hostRouter = require("./routes/hostRouter");

app.use(exp.urlencoded({extended:true}));


app.use((req, resp , next)=>{
  console.log(req.url, req.method);

  next();
});


app.use(userRouter);
app.use(hostRouter);

//adding 404 error page
//we add this at the end of all the routes because if we add it before the routes then it will always show 404 error page as middleware is executed in the order it is written

app.use((req, resp , next)=>{
  resp.status(404).send(`<h1>404 page not found</h1>`)
})

app.listen(3000 , ()=>{
    console.log("Server running on http://localhost:3000");

})