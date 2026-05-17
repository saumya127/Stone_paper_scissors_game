let userScore=0;
let compScore=0;

const choices= document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScoreSpan =document.querySelector("#user-score");
const compScoreSpan =document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random()*3);
    return  options[randIdx];
}

const drawGame = () => {
    console.log("Game is draw");
    msg.innerText = `Game is draw! Score: ${userScore} - ${compScore}`;
     msg.style.backgroundColor = "#081b31";
        msg.style.color = "white";
}

const showWinner = (userWin ,userChoice , compChoice) => {
    if(userWin){
        console.log("User wins");
        msg.innerText = `User wins! Score: ${userScore + 1} - ${compScore}`;
        msg.style.backgroundColor = "skyblue";
        msg.style.color = "black";
        userScore++;
        userScoreSpan.innerText = userScore;
        
    }else{
        console.log("Computer wins");
        msg.innerText = `Computer wins! Score: ${userScore} - ${compScore + 1}`;
         msg.style.backgroundColor = "pink";
        msg.style.color = "black";
        compScore++;
        compScoreSpan.innerText = compScore;
    }
}

const playGame = (userChoice) => {
    console.log("user choice is", userChoice);
    //generate computer choice
    const compChoice = genCompChoice();
    console.log("computer choice is", compChoice);

    if(userChoice === compChoice){
        drawGame();
    }
    else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compChoice === "paper"? false : true;
        }else if(userChoice === "paper"){
            userWin = compChoice === "scissors"?false:true;
        }else {
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin ,userChoice, compChoice );
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",(e)=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})