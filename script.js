
let humanScore = 0;
let computerScore = 0;

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {

    let computerChoice = getRandomInt(3);
    switch (computerChoice) {
        case 0:
            return 'rock';
        case 1:
            return 'paper';
        case 2:
            return 'scissors';
    }
}

function getHumanChoice() {
    let humanChoice = prompt('Choose: rock, paper, or scissors');
    return humanChoice;
}


function playRound(humanChoice, computerChoice) {
    if (humanChoice === 'rock') {
        if (computerChoice === 'rock') {
            console.log("It's a tie")
        }
        else if (computerChoice === 'paper') {
            console.log('Computer Wins');
            computerScore++;
        }
        else {
            console.log('Player Wins');
            humanScore++;
        }
    }
    else if (humanChoice === 'paper') {

        if (computerChoice === 'rock') {
            console.log("Player Wins");
            humanScore++;
        }
        else if (computerChoice === 'paper') {
            console.log("It's a tie");
        }
        else {
            console.log('Computer Wins');
            computerScore++;
        }
    }
    else {

        if (computerChoice === 'rock') {
            console.log("Computer Wins");
            computerScore++;
        }
        else if (computerChoice === 'paper') {
            console.log("Player Wins");
            humanScore++;
        }
        else {
            console.log("It's a tie");
        }
    }
}

let humanSelection = getHumanChoice().toUpperCase();
let computerSelection = getComputerChoice.toUpperCase();

