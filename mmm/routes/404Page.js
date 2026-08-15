let exp = require("express");
let errorController = require("../controllers/404Controller")

let router = exp.Router();
let err = router.use(errorController);

module.exports = err