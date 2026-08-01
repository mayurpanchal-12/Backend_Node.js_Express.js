let http =require("http");  //http module imported

function listner(req, res){
  console.log(req);
}  //this fn will work after server start 

// cfraeting server 

let server = http.createServer(listner)  //server craeted

//starting server 

server.listen(3000, ()=>{
  console.log("server starts");
  
})

