const favMovie = "Avatar";
 let guess = prompt("Guess my fav movie");
 while ((guess != favMovie) && (guess != "quit")) {
    guess = prompt("Wrong guess ! Try again Nigga");
 }
 if (guess == favMovie) {
    console.log("Hurray")
 }else{
    console.log("YOU QUIT")
 }