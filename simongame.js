let gameSeq=[];
let userSeq=[];

let btns=["yellow","red","green","purple"];

let highScore = localStorage.getItem("highScore") || 0 ;
document.getElementById("high-score").innerText = `High Score: ${highScore}`;

let gameStarted=false;
let level=0;

let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
     if(gameStarted==false){
    console.log("game started");
    gameStarted=true;
    levelUp();
     }

     
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")
    },280);    
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash")
    },250);    
}

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
   
    let randomIdx=Math.floor(Math.random()*btns.length);
    let randomColor=btns[randomIdx];
    let randomBtn=document.querySelector(`.${randomColor}`);
    gameSeq.push(randomColor);
    console.log(gameSeq);
    btnFlash(randomBtn);
}

function checkAns(idx){ 
    // let idx=level-1;

    if(userSeq[idx]=== gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
          setTimeout(levelUp,1000);
        }
    } else{

        //  High score check
        if(level > highScore){
            highScore = level;
            localStorage.setItem("highScore", highScore);
            document.getElementById("high-score").innerText = `High Score: ${highScore}`;
        }

        h2.innerHTML=`Game over! Your score is <b>${level}</b> <br >Press any key to re-start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(()=>{
        document.querySelector("body").style.backgroundColor="white";
        },150);

        reset();
    }
   
}

function btnPress(){
    if (!gameStarted) return; 
    // console.log(this);
    let btn=this;
    userFlash(btn);

   userColor = btn.getAttribute("id");
   userSeq.push(userColor);

   checkAns(userSeq.length-1);
}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function reset(){
 gameStarted = false;
 gameSeq = [];
 userSeq = [];
 level = 0;
}