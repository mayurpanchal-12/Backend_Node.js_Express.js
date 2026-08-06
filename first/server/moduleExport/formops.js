let file = require("fs");

let form= (req, resp)=>{
let buffer = [];
      let parsedBody;

         req.on('data' , chunk=>{
          buffer.push(chunk)
         });

         req.on("end", ()=>{
            parsedBody = Buffer.concat(buffer).toString();
            const param = new URLSearchParams(parsedBody);
            const obj = Object.fromEntries(param);
                console.log(obj);

            file.writeFile("user.txt" , JSON.stringify(obj) , (err)=>{
              err ? console.log(err) : console.log("file created successfully")
              
            })

            resp.setHeader("Location" , "/");
            resp.statusCode = 302;
            return resp.end()
              
         })

};

module.exports= form;