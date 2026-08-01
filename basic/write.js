const { log } = require("console");
const fs = require("fs");

fs.writeFile("write.txt" ,"basic file writing", (err)=>{
  err?log(err):log("done")
}
);
