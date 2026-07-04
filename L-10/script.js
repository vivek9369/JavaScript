let btns = document.querySelectorAll("button");

 for(btn of btns) {
  //  btn.onclick  = sayHello;
   // btn.onmouseenter = function () {
   //     console.log("Mose detectes !");
//};
   // console.dir(btn)\
   btn.addEventListener("click", sayHello);
   btn.addEventListener("click", sayName);


 }

 function sayHello() {
    alert("YOOOO !!");
 }
  function sayName() {
    alert("hehehhe !!");
 }