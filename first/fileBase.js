let fs = require('fs');

fs.writeFile("filefirst.txt", "fileeee" , (err)=>{
  err?console.log(err):console.log("done")
})