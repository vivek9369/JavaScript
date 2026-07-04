let num=51;
if(num%10===0){
    console.log("GOOD");
}
else{
    console.log("BAD");
}

//let userName=prompt("Enter your name");
//let age=prompt("Enter your age");
//console.log(userName ,"is",age,"years old");

let Quarter=4;
switch(Quarter){
    case 1:
        console.log("jan  feb march");
        break;
         case 2:
        console.log("april may june july ")
        break;
         case 3:
        console.log("aug sept oct nov dec")
        break;
        default:
            console.log("Invalid month");
}


let str="apple";
if((str[0]==='a')&& (str.length >=5)){
    console.log("Golden ");
}
else{
    console.log("NOT GOLDEN");
}

let a=16 ,b=40,c=10;
if(a>b && a>c) {
    console.log("A is greatest");
}
else if(b>a && b>c){
    console.log("B is greatest");
}
else{
    console.log("C is greatest");
}


