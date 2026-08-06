let http = require("http");
let fs = require("fs");


let server = http.createServer((req, resp)=>{
   console.log("this is url" , req.url);
   console.log("this is method" , req.method);
  //  console.log(req.headers);

   if(req.url=="/"){
    
    resp.setHeader("Content-Type" , "text/html");
        
 
       resp.write('<html>');
        resp.write('<head><title>first page</title></head>');
        resp.write('<body>');
        resp.write('<h1><i><u>node.js learning</u></i></h1>');


      resp.write(`
        <h1>Form</h1>
            <form action="/submit" method="POST">
                <label for="name">Name:</label>
                <input type="text" id="name" name="name" required>
                <br>
                <label for="email">Email:</label>
                <input type="email" id="email" name="email" required>
                <br>
                <button type="submit">Submit</button>
            </form>
        
        `)



        resp.write('</body>');
        resp.write('</html>');

    return resp.end()

      
   }else if(req.url.toLowerCase()==="/submit" && req.method==="POST"){
    
    const buffer=[]
    let parsedbody;
      req.on('data', chunk=>{
          buffer.push(chunk)

      });

      req.on("end", ()=>{
           parsedbody = Buffer.concat(buffer).toString()
            console.log("our parsed buffer is" , parsedbody);

             fs.writeFile("user.txt" , parsedbody , (err)=>{
                if(err){
                    console.log("error in writing file" , err);
                }
             })
            resp.setHeader("Location","/")
            resp.statusCode=302;
return resp.end()
            


      } )


   }
   
   
   
});

const PORT = 3000;

server.listen(PORT ,()=>{
      console.log('server running at http://localhost:3000');

})