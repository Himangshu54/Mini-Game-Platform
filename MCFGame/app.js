const board=document.querySelector(".gameBoard");

const symbols=["A","A","B","B","C","C","1","1","2","2","3","3"];
function shuffle(array){
    for(let i=array.length-1; i>0; i--){
        const j=Math.floor(Math.random()*(i+1));
        [array[i],array[j]]=[array[j],array[i]];
    }
    return array;
}

let shuffledSymbols=shuffle(symbols);
let firstCard=null;
let secondCard=null;
let lockBoard=false;

shuffledSymbols.forEach(symbol =>{
    const card=document.createElement("div");
    card.classList.add("card");
    card.innerHTML=`<div class="cardFace front"></div>
    <div class="cardFace back">${symbol}</div>`;
    board.appendChild(card);
    card.addEventListener("click",()=> flipCard(card,symbol));
});

function flipCard(card,symbol){
    if(lockBoard||card.classList.contains("flip"))return;
    card.classList.add("flip");
    if(!firstCard){
        firstCard={card,symbol};
    }
    else{
        secondCard={card,symbol};
        checkMatch();
    }
}

function checkMatch(){
    if(firstCard.symbol===secondCard.symbol){
        firstCard=null;
        secondCard=null;
    }
    else{
        lockBoard=true;
        setTimeout(()=>{
            firstCard.card.classList.remove("flip");
            secondCard.card.classList.remove("flip");
            firstCard=null;
            secondCard=null;
            lockBoard=false;
        },1000);
    }
}