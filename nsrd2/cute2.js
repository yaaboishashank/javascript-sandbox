const favmovie = "gray";

let guess = prompt("guess are fav movie");

while( (guess!=favmovie)&& (guess!="quit") ){
    guess = prompt("bhai dobara btana padega yr.. galat he ");
}

if( guess == favmovie){
    console.log("man gai guru");
}