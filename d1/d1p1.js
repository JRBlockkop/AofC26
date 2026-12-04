const fs = require('fs');

let arr1 = fs.readFileSync("input.txt").toString().split("\n");

let map = new Map();

arr1.forEach((i)=>{
    if (!map.has(i)) {
        map.set(i,1);
    } else {
        map.set(i,map.get(i)+1);
    }
})

let arr2 = Array.from(map.values()).toSorted().toReversed()

let arr3 = [];

map.forEach((v,k)=>{
    if (v == arr2[0] || v == arr2[1] || v == arr2[2]) {
        arr3.push(Number(k));
    }
})

arr3 = arr3.filter((v) =>{ if(v!=0){return v}})

console.log(arr3)

let result = arr3.reduce((a,c)=> a*c)

console.log("the product of the 3 commons values is: ",result)
