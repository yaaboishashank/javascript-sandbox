// Conditional statements

// if statement

let age = 20 ;

if ( age >= 18){
    console.log("you are old and capable for vote!");
}

let temp = 39 ;
 if (temp>30){
    console.log("is to hot , don't go out there turn on ur ac after that shutup and sleep.");
}

// if-else statement 

let isLoggedin = false ;
if (isLoggedin){
    console.log("welcome back! to ur profile");
} else{
    console.log("please log-in to continue.");
}

let score = 20004;

if (score >= 20003 ){
    console.log(`pro player hmm`);
} else{
    console.log(`well played`)
}


// if...else if...else statement

let grade = 60 ;

if( grade >= 90 ){
    console.log("va bhiaya maja aa ggya , grade A");
}else if  ( grade>=80){
    console.log("kafi husyar ho bhaiya ap toh, grade B");
}else if ( grade>=70){
    console.log("bohot mahanat kiy ho theek he grade C");
}else if (grade>=60){
    console.log("tum tareef ke kabil toh nahe ho par sach me acha kiye agli bar or mahanat krna or maja dila dena , grade D");
} else{
    console.log("bhai tum padai karo ache se");
}

let grade2 = 70;

if (grade2 >= 90) {
  console.log("Excellent! Grade A");
} else if (grade2 >= 80) {
  console.log("Very Good! Grade B"); // This will be executed
} else if (grade2 >= 70) {
  console.log("Good! Grade C");
} else if (grade2 >= 60) {
  console.log("Pass! Grade D");
} else {
  console.log("Fail! Grade F");
}

let timeOfDay = "morning";

if (timeOfDay === "morning") {
  console.log("Good morning!"); // This will be executed
} else if (timeOfDay === "afternoon") {
  console.log("Good afternoon!");
} else if(timeOfDay === "evening") {
  console.log("Good evening!");
}else{
    console.log("good night");
}

// switch statement



// prompt

// prompt("enter ur nmr");

// let str = "    apna collage";
// let newstr = str.trim().toUpperCase();
// console.log(newstr);

// loops


// for(i=40;i>=1;i--){
//   console.log(i);
// }

// for(i=10;i>=1;i=i-2){
//   console.log(i);
// }

// print odd number 1 to 15
for( i=5;i<51;i=i+5){
  console.log(i)
}