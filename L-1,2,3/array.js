let std= ["aaghaz","vivek","ayan","suhail"];
std.push("raunak")
console.log(std);
std.push("ajay")
console.log(std);
std.pop()
console.log(std);
//PUSH POP SHIFT AND UNSHIFT

let months =["jan" ,"feb","marc","april"];
months.shift("jan");
months.shift("feb");
months.unshift("july");
months.unshift("june");
months.indexOf("april");
console.log(months);

//REVERSE AND CONCAT
let a=["red","blue","green"];
let b= ["black","gold","pink"]
//a.concat(b);
console.log(a.concat(b));
console.log(b.reverse());

//SPLICE METHOD

let color=["purple","skyblue","orange","grey"];
//color.splice(0,0,"red" ,"green","pink");
//console.log(color.splice(0));
console.log(color.sort()); 
//SORT
let num=[6,9,4,8,2,1];
console.log(num.sort());
console.log(num.reverse());