let button  = document.createElement("button");
let input  = document.createElement("input");

button.innerHTML = "Click me!"

document.querySelector("body").prepend(input);
document.querySelector("body").prepend(button);


// 2nd assignment

button.setAttribute("id", "btn")
button.setAttribute("placeholder", "username")

