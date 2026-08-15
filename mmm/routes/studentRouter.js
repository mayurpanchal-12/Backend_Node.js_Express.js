let exp = require('express');
let app = exp();
let router = exp.Router();


let formController = require('../controllers/formController')

router.get("/add" , formController.add );
router.post("/addStudent" , formController.formAddedSuccesFull);


module.exports = router; 
