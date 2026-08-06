const fs = require('fs');

const mainForm = (req, resp) => {
  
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
  }


function formAction  (req, resp){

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

let otherUrl = (req, resp)=>{
   resp.setHeader('Content-Type' , 'text/html')
  resp.write("learning.....")
  resp.end()
}

module.exports = {mainForm , formAction , otherUrl};