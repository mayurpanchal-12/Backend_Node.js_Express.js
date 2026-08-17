let exp = require('express');
let app = exp();
let router = exp.Router();


let formController = require('../controllers/formController')

router.get("/add" , formController.add );
router.post("/addStudent" , formController.formAddedSuccesFull);
router.get("/added" ,formController.showAdded);
router.get("/list", formController.studentList);

router.get("/students/:id", formController.showOne);

module.exports = router; 
