//extracting values as it is but also put in file 
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, resp) => {
  console.log(req.method);
  
  if(req.url === "/"){
  resp.setHeader('Content-Type', 'text/html');

  resp.write('<html>');
  resp.write('<head><title>Form Page</title></head>');
  resp.write('<body>');

  resp.write(`
    <form action="/submit-button" method="POST">
      
      <label for="name">Enter your name:</label><br>
      <input type="text" id="name" name="username"><br><br>

      <h4>Choose your gender</h4>

      <label for="male">Male</label>
      <input type="radio" name="gender" id="male" value="male"><br>

      <label for="female">Female</label>
      <input type="radio" name="gender" id="female" value="female"><br><br>

      <input type="submit" value="Submit">
    </form>
  `);

  resp.write('</body>');
  resp.write('</html>');
 return resp.end();
  }else if(req.url.toLocaleLowerCase() === "/submit-button" && req.method == "POST"){

    const body = []
    req.on("data" , chunk =>{
      console.log("these are chunk" , chunk);
      body.push(chunk);
    })

    req.on("end" , ()=>{
      const parsedbody = Buffer.concat(body).toString();
      console.log("this is parsedbody" , parsedbody);
      const param = new URLSearchParams(parsedbody);

  

  const bodyobject = Object.fromEntries(param)
      console.log(bodyobject)
            fs.writeFileSync("formdatttta.txt" , JSON.stringify(bodyobject));
            
    })

      resp.statusCode= 302
      resp.setHeader("Location" , "/")
      return resp.end()


  }
   resp.setHeader('Content-Type' , 'text/html')
  resp.write("learning.....")
  resp.end()
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
