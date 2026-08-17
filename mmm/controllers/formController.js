let path = require('path')
let rootDir = require('../utils/pathutils');

let studentDataModal = require('../model/student')

let add = (req, resp, next)=>{
 resp.sendFile(path.join(rootDir , 'views' , 'addForm.html'))
};

let formAddedSuccesFull =  (req, resp, next)=>{
     console.log(req.body);
     let newStudent ={
                  name : req.body.name,
                  age : req.body.age,
         city : req.body.city
     };
     studentDataModal.addData(newStudent);
     resp.redirect("/added")
};

  let showAdded = (req, resp ,next)=>{
  let students = studentDataModal.getData();
   let latest = students[students.length - 1]; 

   resp.render('added' , {
     pageTitle: 'Student Added Successfully',
    studentName: latest?.name,
    studentAge: latest?.age,
    studentCity: latest?.city
   })
  }

  let studentList = (req, resp , next)=>{
    let students = studentDataModal.getData();
    resp.render('list' , {students})
  };

  let showOne = (req, resp , next) => {
  let student = studentDataModal.getStudentById(req.params.id);
  if (!student) return resp.status(404).render('notFound' ,{
      message: 'Student not found'
  })
  resp.render('studentDetail', { student });
};

module.exports ={ add, formAddedSuccesFull , showAdded  , studentList , showOne}