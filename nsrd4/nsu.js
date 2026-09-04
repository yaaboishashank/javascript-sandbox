let btns=document.querySelectorAll("button");

// function sayhello(){
//     console.log("hii this's H i'm good boy");
// }

// function sayname(){
//     console.log("jaa na chtiye");
// }

for(btn of btns){
    // btn.onclick = sayhello ;
    // btn.onmouseenter = function (){
    //     console.log("your mouse on the button");
    // }
    // btn.addEventListener("click",sayhello);
    btn.addEventListener ("click",clickbtn);
    btn.addEventListener("dblclick", function(){
        console.log(" you double me !");
    });
}

function clickbtn (){
    console.log("button was clicked");
} 




