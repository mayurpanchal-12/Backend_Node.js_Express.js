let exp = require('express')
let router = exp.Router();
let homecontroller = require("../controllers/homeController");


router.get("/" ,homecontroller );

module.exports = router;