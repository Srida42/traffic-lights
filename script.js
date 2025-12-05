let red=document.getElementById("red");
let yellow=document.getElementById("yellow");
let green=document.getElementById("green");
function turnalloff (){
    red.style.backgroundColor="grey";
    yellow.style.backgroundColor="grey";
    green.style.backgroundColor="grey";
    red.style.boxShadow = "none";
    yellow.style.boxShadow = "none";
    green.style.boxShadow = "none";
}
function redclick(){
    turnalloff();
    red.style.backgroundColor="red";
    red.style.boxShadow="0 0 20px 2px brown";
}
function yellowclick(){
    turnalloff();
    yellow.style.backgroundColor="yellow";
    yellow.style.boxShadow="0 0 20px 2px orange";
}
function greenclick(){
    turnalloff();
    green.style.backgroundColor="green";
    green.style.boxShadow="0 0 20px 2px greenyellow";
}
