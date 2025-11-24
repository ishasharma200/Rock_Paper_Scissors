let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");
let  msg = document.querySelector("#msg");
let userScorePara = document.querySelector("#user-score");
let compScorePara = document.querySelector("#comp-score");
//function for computer choice
const genCompChoice = () =>
{
   let options = ["rock" , "paper" , "scissors"];
 const randomIdx =  Math.floor(Math.random() * 3);
 return options[randomIdx];
};

const showWinner = (userWin, userChoice, compChoice) =>
{
    if (userWin){
userScore++;
userScorePara.innerText = userScore;
msg.innerText=`You Win! your ${userChoice} beats ${compChoice}`;
msg.style.backgroundColor="green";
    }
    else {
       compScore++;
       compScorePara.innerText = compScore;
        msg.innerText=`You Loose. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
}

//function for draw match
const drawGame = () =>
{
    msg.innerText="It Was A Draw.Play Again.";
    msg.style.backgroundColor="rgb(31, 26, 74)";
}


const playGame = (userChoice) =>
{
console.log("user choose " , userChoice);
const compChoice = genCompChoice();
console.log("computer choose " , compChoice);

if (userChoice===compChoice)
{
    drawGame();
}
else {
    let userWin = true;
    if (userChoice === "rock"){
      userWin =  compChoice ==="paper" ? false : true;
}
else if (userChoice === "paper"){
    userWin = compChoice === "scissors" ? false : true;
} else 
{
   userWin= compChoice === "rock" ? false : true;
}
showWinner(userWin, userChoice, compChoice);
}
};


choices.forEach((choice) =>
{
choice.addEventListener("click", () =>
{
    //function for user choicer
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
});
});
