let exp = require('express');
let parser = require('body-parser');
let app = exp();

app.get("/",(req, resp , next)=>{
  resp.send("home page");
});

app.get("/form" , (req, resp ,next)=>{
  resp.send(`<h1>Form Page</h1>
    <form action="/form" method="post">
  <input type="text" name="username" placeholder="Enter your name">
  <input type="submit" value="Submit">
  </form>`);
})

app.use(parser.urlencoded({extended:true}));

app.post("/form" , (req, resp ,next)=>{
  console.log(req.body);
  resp.send(`<h1>Form Submitted</h1>
  <p>Username: ${req.body.username}</p>`);
})


app.listen(3000, () => {
        console.log("Server running on http://localhost:3000");

});
