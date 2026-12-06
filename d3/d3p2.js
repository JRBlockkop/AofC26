const fs = require('fs');

let arr1 = fs.readFileSync('input.txt').toString().split("\n");

let arr2 = arr1.filter((v)=>{if(v!=''){return v}})

let arr3 = arr2.map((v)=>{return v.split("")})

let counter = 0;

arr3.forEach((v1,i1)=>{
    v1.forEach((v2,i2)=>{
        if (v2 == '#') {
            v1.slice(i2 + 1).forEach((v3,i3)=>{
                arr3.slice(i1).forEach((v4,i4)=>{
                    try{
                        if (arr3[i1+i4][i2+i3+1] == '#') {
                            counter += (arr3[i1+i3+i4+1][i2+i3-i4+1]=='#'&&arr3[i1+i3+1][i2-i4]=='#')
                        }
                    }catch(_){}
                })
            })
        }
    })
})

console.log("the are",counter,"many squares");