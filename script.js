let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let randomNum = Math.floor(Math.random() * 3);
    if (randomNum === 0) {
        return "rock";
    } else if (randomNum === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    let humanChoice = prompt("Pick rock, paper or scissors.");
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice === "rock" || humanChoice === "paper" || humanChoice === "scissors") {
        return humanChoice;
    } else {
        console.log("Invalid input!");
        return null;
    }
}

function playRound(humanChoice, computerChoice) {    
    console.log(`Human picked: ${humanChoice}`);
    console.log(`Computer picked: ${computerChoice}`);
    
    if (humanChoice === computerChoice) {
        console.log("It's a draw!");
        return;
    }
    
    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        console.log("You win!");
    } else {
        computerScore++;
        console.log("You lose!");
    }
}

function playGame() {
    humanScore = 0;
    computerScore = 0;
    
    console.log("=== ROCK PAPER SCISSORS ===\n");
    
    for (let round = 1; round <= 5; round++) {
        console.log(`--- Round ${round} ---`);
        
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        
        playRound(humanSelection, computerSelection);
        
        console.log(`Score - You: ${humanScore}, Computer: ${computerScore}\n`);
    }
    
    console.log("=== GAME OVER ===");
    console.log(`Final Score - You: ${humanScore}, Computer: ${computerScore}`);
    
    if (humanScore > computerScore) {
        console.log("🎉 YOU WIN THE GAME!");
    } else if (computerScore > humanScore) {
        console.log("💔 YOU LOSE THE GAME!");
    } else {
        console.log("🤝 IT'S A TIE!");
    }
}

playGame();