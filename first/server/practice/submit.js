let fs =require("fs")
let submit = (req, resp)=>{
let buffer = [];
           let parsedBuffer;
           
           req.on("data",chunk=>{
             buffer.push(chunk)
           });
           
           req.on("end" , ()=>{
            parsedBuffer = Buffer.concat(buffer).toString()
             let param = new  URLSearchParams(parsedBuffer);
             let obj = Object.fromEntries(param);

             fs.writeFile("inf.txt" , JSON.stringify(obj) ,(err)=>{
              console.log(err);          
             });
              resp.setHeader("Location" ,"/");
              resp.statusCode=302;
          return    resp.end()
          })

   


};

module.exports = submit;