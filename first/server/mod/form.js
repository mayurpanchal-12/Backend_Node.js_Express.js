let fs = require('fs');

let form = (req, resp)=>{

 let buffer = []
  let parsedBody;
       req.on("data" , chunk=>{
         buffer.push(chunk)
       });

       req.on("end" , ()=>{
        parsedBody = Buffer.concat(buffer).toString();
        let param = new URLSearchParams(parsedBody);
        let obj = Object.fromEntries(param);
        console.log(obj);

          fs.writeFile('info.txt' , JSON.stringify(obj) , (err)=>{
            console.log(err);            
          });

          resp.setHeader("Location" , "/");
          resp.statusCode = 302;
          return resp.end();
       });




   };

   module.exports = form;
   