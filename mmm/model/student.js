let fs = require("fs");
let path = require("path");
let rootDir = require("../utils/pathutils");
const { json } = require("body-parser");

let dataPath = path.join(rootDir , 'data' , 'students.json');

//read all stu from file 

function getData(){
  try{
 let fileData = fs.readFileSync(dataPath ,'utf-8');
    return JSON.parse(fileData)
  }catch(err){
    return []
  }
}


//save stu to file 

function saveData(student){
  try{
    fs.writeFileSync(dataPath , JSON.stringify(student , null , 2))
  }catch(err){
   console.log(err);
   
  }
}

//add new stu
function addData(stu) {
  let students = getData();
  stu.id = Date.now()  // 1. Get all existing students
  students.push(stu);        // 2. Add the new student
  saveData(students);        // 3. Save the updated list
};

function getStudentById(id){
return getData().find(s => String(s.id) === String(id));
}


module.exports = {getData , addData , getStudentById}