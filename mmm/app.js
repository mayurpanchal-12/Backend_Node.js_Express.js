let exp = require("express");
let app = exp();


let homeRouter = require('./routes/homeRoute');
let FormRouter = require('./routes/studentRouter') 
let err = require("./routes/404Page");

app.set("view engine", "ejs");
app.set("views", "views");


app.use(exp.urlencoded({extended:"true"}));

app.use(homeRouter);
app.use(FormRouter);
app.use(err);


app.listen(3000,()=>{
     console.log('server running at http://localhost:3000');
})