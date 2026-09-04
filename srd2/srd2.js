// Arrays=====

let name=["shashank","ananya","harhit","annu"];
console.log(name);
name[0]="harsh";
console.log(name);
console.log(name[2]);
name[11]="annudrlng";
console.log(name);

//array methods

let cars=["audi","BMW","lembo","benz","mustang"];
cars.push("farari");
console.log(cars);
cars.pop();
console.log(cars);
cars.unshift("G-class");
console.log(cars);
cars.shift();
console.log(cars);


//index of 

let bikes =["kawasaki","mt15","ns200","310rr"];
console.log(bikes.indexOf("ns200"));
//return 2
console.log(bikes.indexOf("pulser"));
//return -1
console.log(bikes.includes("ns200"));
//return boolion value
console.log(bikes.includes("zx10r"));
//return boolion value

// array references 
let prop=["a","b","c"];
let proper=prop;
console.log(proper);
console.log(prop===proper);
prop.push("d");
console.log(proper);
proper.pop();
console.log(proper);

// the array name is constant, and the elements inside the array are nonconstant. 

//LOOPS 
console.log("1");
console.log("2");
console.log("3");
console.log("4");
console.log("5");

// for loops 

for(let i=1; i<=15 ;i=i+2){
    console.log(i);
}

console.log(`backword`);

for(let i=15; i>=1; i=i-2){
    console.log(i)
}



for(let i=2; i<=14 ;i=i+2){
    console.log(i);
}
console.log(`backword`);

for(let i=14; i>=2; i=i-2){
    console.log(i)
}


//               infinite loop
            // DANGER

// for(let i=1; i>=0;i++){
//     console.log(i)
// }

// for(let i=5; i<=50 ;i=i+5){
//     console.log(i);
// }


//PROGRAM FOR A TABLE GENERATOR . 

let n=prompt("write your number");
// parseInt == prompt is give a responce as a string. so parseInt is  convert a num into a string . 
n=parseInt(n);
for( let i=n; i<=n*10; i=i+n){
    console.log(i);
} 









