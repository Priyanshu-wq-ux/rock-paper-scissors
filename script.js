function getComputerChoice() {
    const num = Math.floor(Math.random() * 3);
    if (num === 0) return "rock";
    if (num === 1) return "paper";
    return "scissors";
}

function getHumanChoice() {
    let choice = prompt("Give your choice! (rock, paper, or scissors)");
    if (choice === null) return null;
    choice = choice.trim().toLowerCase();
    if (choice !== "rock" && choice !== "paper" && choice !== "scissors") {
        console.error("Wrong Input!");
        return getHumanChoice();
    }
    return choice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.trim().toLowerCase();
    if (humanChoice === computerChoice) {
        console.log(`It's a TIE! Both chose ${humanChoice}.`);
    } 
    else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        console.log(`You Win! ${humanChoice} beats ${computerChoice}.`);
        humanScore++;
    } 
    else {
        console.log(`You Lose! ${computerChoice} beats ${humanChoice}.`);
        computerScore++;
        }
    }

    for (let round = 1; round <= 5; round++) {
        console.log(`--- Round ${round} ---`);
        const humanSelection = getHumanChoice();
        if (humanSelection === null) {
            console.log("Game cancelled.");
            return;
        }
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    console.log(`\nFinal Score — You: ${humanScore} | Computer: ${computerScore}`);
    if (humanScore > computerScore) {
        console.log("YOU WIN THE GAME!");
    } 
    else if (humanScore < computerScore) {
        console.log("YOU LOSE THE GAME!");
    } 
    else {
        console.log("THE GAME IS A TIE!");
    }
}

playGame();