const fs = require('fs');

let arr1 = fs.readFileSync('input.txt').toString().split("\n");

let arr2 = arr1.filter((v)=>{if(v!=''){return v}})

let arr3 = arr2.map((v)=>{return v.split("")})

let counter = 0;

arr3.forEach((v1,i1)=>{
    v1.forEach((v2,i2)=>{
        if (v2 == '#') {
            v1.slice(i2 + 1).forEach((v3,i3)=>{
                if (v3 == '#') {
                     try{counter += (arr3[i1+i3+1][i2+i3+1]=='#' && arr3[i1+i3+1][i2]=='#')}catch(_){}
                }
            })
        }
    })
})

console.log("the are",counter,"many squares");
