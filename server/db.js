const mysql=require("mysql2")

const db=mysql.createConnection({

host:"localhost",
user:"root",
password:"thuong2004",
database:"logistics_dss"

})

db.connect(err=>{

if(err){
console.log("Database error:",err)
}else{
console.log("Database connected")
}

})

module.exports=db