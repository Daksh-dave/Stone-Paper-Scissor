let userScore=0;
let compScore=0;
 
let option=document.querySelectorAll(".imga");
 // console.dir(option);


const playGame = (userSelect)=>{
    let num=Math.floor(Math.random()*3);
    let compSelect;
    if(num%3===0) compSelect="scissor";
    else if(num%3===1) compSelect="paper";
    else compSelect="rock";
   
    // parity is for Draw
    let parity=0;
    let userParity=0;
    let compParity=0;
    // comp win chances
if((compSelect=="scissor" && userSelect=="paper") || (userSelect=="rock" && compSelect=="paper") || (userSelect=="scissor" && compSelect=="rock" )){
    compScore++;
    parity=0;
    compParity=1;
}
else if((compSelect==userSelect)){
 parity=1;
}

else{
    userScore++;
    parity=0;
    userParity=1;
}

 msg(userParity,compParity,parity);

}

const msg = (userParity,compParity,parity)=>{ 
    
    
let massage=document.querySelector("#dspmsg");

if(parity===1){
        massage.style.transition="transform 0.5s ease 0.5s";
        massage.innerText = " It's Draw , Press to Play Again";
        massage.style.backgroundColor="#ffd60a";
        massage.style.boxShadow="2px 6px 6px #ffc300";
        massage.style.animation="inout 1s ease-in-out 0s 100";
     }


     else if(userParity>compParity){
       massage.style.transition="transform 0.5s ease 0.5s";
       massage.innerText = "Congratulation You win ! , Press to Play Again";
       massage.style.backgroundColor="green";
       massage.style.color="white";
       massage.style.animation="bounce 2s ease-in 0s 100";
       massage.style.boxShadow=" 2px 6px 6px darkgreen";
    }

    else {
       massage.style.transition="transform 0.5s ease 0.5s";
       massage.style.animation="shake 2s ease-in 0s 100";
       massage.innerText = " Ohh No! System win , Better luck Next Time , Press to Play Again";
       massage.style.backgroundColor="orangered";
       massage.style.color="white";
       massage.style.boxShadow="2px 6px 6px #dd2d4a";
    }
       let userboard=document.querySelector("#user-score");
          userboard.innerText=userScore;
         let compboard=document.querySelector("#comp-score");
           compboard.innerText=compScore;
}



option.forEach((imga)=>{
   console.log(imga);
    imga.addEventListener("click",()=>{
     const userSelect=imga.getAttribute("id");
        console.log("option Selected was",userSelect);
        playGame(userSelect);
    });
});


let resetbtn=document.querySelector("#reset");
resetbtn.addEventListener("click",()=>{
    
    userScore=0;
    compScore=0;
      
    let userboard=document.querySelector("#user-score");
         userboard.innerText=userScore;
    let compboard=document.querySelector("#comp-score");
            compboard.innerText=compScore;

    let massage=document.querySelector("#dspmsg");
    massage.innerText="Play Your Move";
    massage.style.color="";
    massage.style.backgroundColor="";
    massage.style.boxShadow="";
    massage.style.animation="none";
})