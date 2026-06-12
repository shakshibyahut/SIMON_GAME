let gameSeq=[];
let userSeq=[];
let btns=["yellow","red","green","purple"];

let start= false;
let level=0;

// let btn=document.querySelectorAll("button")

window.addEventListener("keypress" ,function (){
    if(start ==false){
        console.log("game started");
        start=true;

        levelUp();
    }
   
})
function btnflash(btn) {
    btn.classList.add("flash");
setTimeout( function(){
btn.classList.remove("flash");  
    },250);
}

let h2=document.querySelector("h2");
function levelUp(){
    level++;
    h2.innerText=`Level ${level}`;
    let rndIndx=Math.floor(Math.random()*3);
    let ranColor=btns[rndIndx];
    gameSeq.push(ranColor);
    console.log(gameSeq);
    let btnColor=document.querySelector(`.${ranColor}`);
    btnflash(btnColor);
  userSeq=[];
} 
function seqMatch(indx) {
  if(userSeq[indx]===gameSeq[indx]){
    if (userSeq.length==gameSeq.length){
    setTimeout(levelUp,1000);
    }
  }
  else{
    h2.innerHTML=`Game over! Your score is <b>${level}<b/> <br/> Press any key to start the Game`
   document.querySelector("body").style.backgroundColor="red";
   setTimeout(function(){
     document.querySelector("body").style.backgroundColor="white";
   },150);
    restart();
  }
}

function btnPress() {
btnflash(this);
let btn=this;
 let userColor=btn.getAttribute("id");
userSeq.push(userColor);
console.log(userSeq);

seqMatch(userSeq.length-1);

}

let btnAll= document.querySelectorAll(".btn");
for(btn of btnAll) {
    btn.addEventListener("click",btnPress);
}

function restart(){
    start=false
    userSeq=[];
    gameSeq=[];
    level=0;
}