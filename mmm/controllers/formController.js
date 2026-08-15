let path = require('path')
let rootDir = require('../utils/pathutils')

let add = (req, resp, next)=>{
 resp.sendFile(path.join(rootDir , 'views' , 'addForm.html'))
};

let formAddedSuccesFull =  (req, resp, next)=>{
     console.log(req.body);
     resp.render("added" , {pageTitle : "Student Added Successfully",
         studentName : req.body.name,
         studentAge : req.body.age,
         studentCity : req.body.city

     });
};

module.exports ={ add, formAddedSuccesFull }