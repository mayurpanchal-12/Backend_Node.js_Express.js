


let link = (req , resp)=>{
  
   resp.setHeader('Content-Type' , 'text/html');
   resp.write(`
        <html>
        <a href="/cal"><i><b>calculator</b></i></a>
        </html>      
      `);
    return resp.end()
}

let calculator = (req , resp)=>{  
    resp.setHeader('Content-Type' , 'text/html')
    resp.write(`
          
      <html>
       <form action = "/result" method= "POST">
         <input type = "number" name="num1">
         <input type = "number" name= "num2">
         <input type="submit" value="sum"> 
      </form>
      </html> 
      `)
    return resp.end()
}

let result = (req, resp)=>{

    const body = []

  req.on("data" , chunk=>{
   body.push(chunk)
  })

  req.on("end" , ()=>{

  const parsedbody = Buffer.concat(body).toString()
  const param = new URLSearchParams(parsedbody);
  const obj = Object.fromEntries(param);
  
  let num1 = Number(obj.num1);
  let num2 = Number(obj.num2)

   resp.setHeader('Content-Type' , 'text/html')
    resp.write(`
          
      <html>
       result is : ${num1 + num2} 
      </html> 
      `)
    return resp.end()
});
}  

    
module.exports = {link , calculator , result}