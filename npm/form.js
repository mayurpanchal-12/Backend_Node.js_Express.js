const fs = require('fs') 
    
let form = (req , resp)=>{
  resp.setHeader('Content-Type' , 'text/html')

  resp.write(`
      <html>
     <head><title>Form Page</title></head>
  
     <body>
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
  

  </body>
  </html>
    `)
    return resp.end()
}


let submission= (req , resp )=>{    

  const body = []
  req.on("data" , chunk=>{
    body.push(chunk)
  })

  req.on("end" , ()=>{
     const parsedbody = Buffer.concat(body).toString();
     const param = new URLSearchParams(parsedbody);
     const obj = Object.fromEntries(param);
   console.log(param);
   console.log(obj)
   let name = obj.username;
   let gender = obj.gender
     fs.writeFileSync('formdata.txt' , `${name} , ${gender}`)

     resp.statusCode = 302;
     resp.setHeader("location" , "/");
    resp.end()
  })

}

module.exports = {form , submission}