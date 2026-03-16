/* =========================
MAP INIT
========================= */

var map = L.map('map').setView([16.4637,107.5909],12)

L.tileLayer(
'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
{maxZoom:19}
).addTo(map)

let markers=[]
let routeLine=null
let chart=null



/* =========================
LOAD DASHBOARD DATA
========================= */

async function loadDashboard(){

let w=await fetch("/warehouses")
let warehouses=await w.json()

let d=await fetch("/deliveries")
let deliveries=await d.json()

let v=await fetch("/vehicles")
let vehicles=await v.json()

document.getElementById("warehouseCount").innerText=warehouses.length
document.getElementById("deliveryCount").innerText=deliveries.length
document.getElementById("vehicleCount").innerText=vehicles.length

createChart(
warehouses.length,
deliveries.length,
vehicles.length
)

loadDeliveryTable(deliveries)

showMarkers(warehouses,deliveries)

}



/* =========================
MAP MARKERS
========================= */

function showMarkers(warehouses,deliveries){

markers.forEach(m=>map.removeLayer(m))
markers=[]

warehouses.forEach(w=>{

let marker=L.circleMarker(
[w.latitude,w.longitude],
{color:"blue",radius:9}
).addTo(map)
.bindPopup("Kho: "+w.name)

markers.push(marker)

})

deliveries.forEach(d=>{

let marker=L.circleMarker(
[d.latitude,d.longitude],
{color:"red",radius:7}
).addTo(map)
.bindPopup("Điểm giao: "+d.name)

markers.push(marker)

})

}



/* =========================
TABLE DELIVERY POINT
========================= */

function loadDeliveryTable(points){

let table=document.getElementById("deliveryTable")

table.innerHTML=""

points.forEach(p=>{

let row=`

<tr>
<td>${p.id}</td>
<td>${p.name}</td>
<td>${p.latitude}</td>
<td>${p.longitude}</td>
<td>${p.demand}</td>
</tr>

`

table.innerHTML+=row

})

}



/* =========================
CHART
========================= */

function createChart(w,d,v){

if(chart){
chart.destroy()
}

const ctx=document.getElementById("chart")

chart=new Chart(ctx,{
type:"bar",
data:{
labels:["Kho","Điểm giao","Xe"],
datasets:[{
label:"Số lượng",
data:[w,d,v]
}]
}
})

}



/* =========================
RUN OPTIMIZATION
========================= */

async function runOptimization(){

let res = await fetch("/optimize")
let data = await res.json()

let route = data.route

let d = await fetch("/deliveries")
let deliveries = await d.json()

let latlngs=[]
let routeText=[]

route.forEach(id => {

let point = deliveries.find(p => p.id == id)

if(point){

latlngs.push([point.latitude, point.longitude])
routeText.push(point.name)

}

})

if(routeLine){
map.removeLayer(routeLine)
}

routeLine = L.polyline(latlngs,{
color:"red",
weight:5
}).addTo(map)

map.fitBounds(routeLine.getBounds())

document.getElementById("result").innerHTML =
"<b>Lộ trình tối ưu:</b><br>Kho → "
+ routeText.join(" → ")

}



/* =========================
MENU FUNCTIONS
========================= */

function showDashboard(){

document.getElementById("title").innerText="Dashboard"

loadDashboard()

}

function showWarehouse(){

document.getElementById("title").innerText="Quản lý kho hàng"

document.getElementById("content").innerHTML=`

<h3>Thêm kho hàng</h3>

<input class="form-control mb-2" id="wName" placeholder="Tên kho">

<input class="form-control mb-2" id="wLat" placeholder="Latitude">

<input class="form-control mb-2" id="wLng" placeholder="Longitude">

<button class="btn btn-primary" onclick="addWarehouse()">
Thêm kho
</button>

`
}

function showDelivery(){

document.getElementById("title").innerText="Quản lý điểm giao"

document.getElementById("content").innerHTML=`

<h3>Thêm điểm giao</h3>

<input class="form-control mb-2" id="dName" placeholder="Tên điểm">

<input class="form-control mb-2" id="dLat" placeholder="Latitude">

<input class="form-control mb-2" id="dLng" placeholder="Longitude">

<input class="form-control mb-2" id="dDemand" placeholder="Nhu cầu">

<button class="btn btn-primary" onclick="addDelivery()">
Thêm điểm giao
</button>

`
}
function showVehicle(){

document.getElementById("title").innerText="Quản lý phương tiện"

document.getElementById("content").innerHTML=`

<h3>Thêm phương tiện</h3>

<input class="form-control mb-2" id="vName" placeholder="Tên xe">

<input class="form-control mb-2" id="vCapacity" placeholder="Sức chứa">

<button class="btn btn-primary" onclick="addVehicle()">
Thêm phương tiện
</button>

`

}
function optimize(){
document.getElementById("title").innerText="Tối ưu phân phối"
runOptimization()
}

function report(){
document.getElementById("title").innerText="Báo cáo"
}



/* =========================
EXPORT EXCEL
========================= */

function exportExcel(){

let table=document.querySelector("table")
let html=table.outerHTML

let url='data:application/vnd.ms-excel,' + escape(html)

let link=document.createElement("a")

link.href=url
link.download="report.xls"
link.click()

}

async function addWarehouse(){

let name=document.getElementById("wName").value
let latitude=document.getElementById("wLat").value
let longitude=document.getElementById("wLng").value

await fetch("/warehouses",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name,latitude,longitude})
})

alert("Đã thêm kho")

showDashboard()

}

async function addDelivery(){

let name=document.getElementById("dName").value
let latitude=document.getElementById("dLat").value
let longitude=document.getElementById("dLng").value
let demand=document.getElementById("dDemand").value

await fetch("/deliveries",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name,latitude,longitude,demand})
})

alert("Đã thêm điểm giao")

showDashboard()

}

async function addVehicle(){

let name=document.getElementById("vName").value
let capacity=document.getElementById("vCapacity").value

await fetch("/vehicles",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
name:name,
capacity:capacity
})
})

alert("Đã thêm phương tiện")

showDashboard()

}



/* =========================
INIT
========================= */

loadDashboard()