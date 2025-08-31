let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset");
let newGameBtn=document.querySelector("#new");
let msgContainer=document.querySelector(".msgContainer");
let msg=document.querySelector("#msg");
let turnO=true;
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetGame=()=>{
    turnO=true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
     if(turnO){
        box.innerText="O";
        turnO=false;
     } 
     else{
        box.innerText="X";
        turnO=true;
     } 
     box.disabled=true;
     
     checkWinner();
    });
});
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};
const showWinner=(winner)=>{
    msg.innerText=`Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};
const checkWinner=()=>{
    for(let pattern of winPatterns){
        let po1Val=boxes[pattern[0]].innerText;
        let po2Val=boxes[pattern[1]].innerText;
        let po3Val=boxes[pattern[2]].innerText;
        if(po1Val!="" && po2Val!="" && po3Val!=""){
            if(po1Val===po2Val && po2Val===po3Val){
                console.log("Winner",po1Val);
                showWinner(po1Val);
            }
        }
    }
};

newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);