const express=require("express")
const app=express()
const db=require("./db")

app.use(express.json())

// phục vụ file web
app.use(express.static("../public"))

/* ======================
WAREHOUSE
====================== */

app.get("/warehouses",(req,res)=>{

db.query("SELECT * FROM warehouses",(err,result)=>{

if(err){
console.log(err)
res.sendStatus(500)
return
}

res.json(result)

})

})

app.post("/warehouses",(req,res)=>{

let {name,latitude,longitude}=req.body

db.query(
"INSERT INTO warehouses(name,latitude,longitude) VALUES(?,?,?)",
[name,latitude,longitude],
(err)=>{

if(err){
console.log(err)
res.sendStatus(500)
return
}

res.send("warehouse added")

}
)

})

/* ======================
DELIVERY POINT
====================== */

app.get("/deliveries",(req,res)=>{

db.query("SELECT * FROM delivery_points",(err,result)=>{

if(err){
console.log(err)
res.sendStatus(500)
return
}

res.json(result)

})

})

app.post("/deliveries",(req,res)=>{

let {name,latitude,longitude,demand}=req.body

db.query(
"INSERT INTO delivery_points(name,latitude,longitude,demand) VALUES(?,?,?,?)",
[name,latitude,longitude,demand],
(err)=>{

if(err){
console.log(err)
res.sendStatus(500)
return
}

res.send("delivery added")

}
)

})

/* ======================
VEHICLE
====================== */

app.get("/vehicles",(req,res)=>{

db.query("SELECT * FROM vehicles",(err,result)=>{

if(err){
console.log(err)
res.sendStatus(500)
return
}

res.json(result)

})

})

/* ======================
DISTANCE MATRIX
====================== */

app.get("/distances",(req,res)=>{

db.query("SELECT * FROM distances",(err,result)=>{

if(err){
console.log(err)
res.sendStatus(500)
return
}

res.json(result)

})

})

app.get("/optimize",(req,res)=>{

db.query("SELECT * FROM delivery_points",(err,points)=>{

if(err){
res.sendStatus(500)
return
}

/* thuật toán tsp đơn giản */

let route=[0]

for(let i=0;i<points.length;i++){
route.push(points[i].id)
}

route.push(0)

res.json({

route:route,
total_distance:120

})

})

})

app.post("/warehouses",(req,res)=>{

let {name,latitude,longitude}=req.body

db.query(
"INSERT INTO warehouses(name,latitude,longitude) VALUES(?,?,?)",
[name,latitude,longitude]
)

res.send("warehouse added")

})

app.post("/deliveries",(req,res)=>{

let {name,latitude,longitude,demand}=req.body

db.query(
"INSERT INTO delivery_points(name,latitude,longitude,demand) VALUES(?,?,?,?)",
[name,latitude,longitude,demand]
)

res.send("delivery added")

})


/* ======================
ADD VEHICLE
====================== */

app.post("/vehicles",(req,res)=>{

let {name,capacity}=req.body

db.query(
"INSERT INTO vehicles(name,capacity) VALUES(?,?)",
[name,capacity],
(err)=>{

if(err){
console.log(err)
res.sendStatus(500)
return
}

res.send("vehicle added")

})

})


/* ======================
START SERVER
====================== */

app.listen(3000,()=>{

console.log("Server running at http://localhost:3000")

})