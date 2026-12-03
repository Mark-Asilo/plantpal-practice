const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
];

function needsWater(list) {           
 // I change the "> 30" and change it into "< 70" so that it will add moisture to plants with mositure < 30                                    
  return list.filter((p) => p.moisture < 70); 
}

console.log("Water these:", needsWater(readings).map((p) => p.name));