function tsp(points,distances){

let route=[points[0]]

let visited=new Set()

visited.add(points[0])

while(route.length<points.length){

let last=route[route.length-1]

let nearest=null
let min=Infinity

for(let p of points){

if(!visited.has(p)){

let d=distances[last][p]

if(d<min){

min=d
nearest=p

}

}

}

route.push(nearest)
visited.add(nearest)

}

return route

}

module.exports=tsp