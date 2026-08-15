let exp = require("express");
let app = exp();

app.use((req, resp , next)=>{
  console.log(req.method , req.url);
  next();
})

app.use(exp.urlencoded({extended:true}))


app.get("/", (req, resp , next)=>{
  resp.send(`
    <h1> welcome to airbnb </h1>
    <a href="/homePage">home page</a>
    `)
});


app.get("/homePage" , (req, resp , next)=>{
  resp.send(`
    <h1>register your home: </h1>
         <form action="/homePage"  method="POST">
         <input type="text" name ="houseName" placeholder="house name">
         <input type="submit">
         </form>
    `)
});


app.post("/homePage", (req , resp, next)=>{
  console.log(req.body);
  
  resp.send(`
      <h1> home registered</h1>
      <a href="/homePage">go to home page</a>
    `)
})

app.listen(3000 , ()=>{
    console.log("Server running on http://localhost:3000");

})