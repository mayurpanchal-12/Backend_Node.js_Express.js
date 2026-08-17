const fs = require("fs")
const path = require('path')

const rootDir = require("../utils/pathUtil");
const { json } = require("body-parser");

let registerHome =[];

module.exports = class home{
     
 constructor(houseName , price , location , rating , photoUrl){
        this.houseName = houseName;
        this.price = price;
        this.location = location ; 
        this.rating = rating;
        this.photoUrl = photoUrl;
 };

 save(){
  registerHome.push(this)
  const homepath = path.join(rootDir , 'data' ,'homes.json');
  fs.writeFile(homepath , JSON.stringify(registerHome), err=>{
    console.log("file writing hanppens" , err);
    
  })
 };
 static fetchAll(callback){
    const homepath = path.join(rootDir , 'data' ,'homes.json');
        fs.readFile(homepath , (err , fileContent)=>{
            if(err){
                console.log("error in reading file" , err);
                registerHome = [];
            }
            else{
                registerHome.push(...JSON.parse(fileContent));
            }
        })
  return registerHome;
 }

}