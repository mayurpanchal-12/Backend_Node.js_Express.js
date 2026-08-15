let path = require("path");
let rootDir = require('../utils/pathutils')

let homeController = (req, resp ,next)=>{
  resp.sendFile(path.join(rootDir , 'views' , 'home.html'))
}
module.exports = homeController;