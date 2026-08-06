let exp = require("express");
let app = exp();

app.get("/about", (req, resp)=>{
    resp.send("this is about page");
});

app.get("/contact", (req, resp)=>{
    resp.send("this is contact page");
});

app.get("/", (req, resp)=>{
    resp.send("this is home page");
});



app.listen(3000 ,()=>{
   console.log('server running at http://localhost:3000');
} );