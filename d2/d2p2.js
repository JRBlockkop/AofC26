const fs = require('fs');

let band = "roygbv";
let current = 1;
let counter = 1;

function calc_jump(c,v) {
    if (v == c) {
        return 6;
    }
    if (v > c) {
        return v - c;
    } else {
        return 6 + v - c;
    }
}

let arr1 = fs.readFileSync("input.txt").toString().split("");

arr1 = arr1.filter((v)=>{if(v!=""&&v!="\n"){return v}})

arr1 = arr1.map((v)=>{return band.indexOf(v)+1}).toSorted().toReversed().map((v)=>{return band[v-1]})
console.log("Rearanging")

arr1.forEach((v)=>{
    let v1 = calc_jump(current,band.indexOf(v)+1);

    current = (current + v1 - 1) % 6 + 1;

    counter += v1;
})

console.log("The counter of the robot says:",counter)
