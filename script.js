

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

const userWinsText = document.getElementById('user-wins');
const botWinsText = document.getElementById('bot-wins');
const tieText = document.getElementById('ties');

const roundWinnerText = document.getElementById('round-winner');
const roundCounterText = document.getElementById('round-counter');


const rockbtn = document.getElementById('rock');
const paperbtn = document.getElementById('paper');
const scissorsbtn = document.getElementById('scissors');

let humanChoice = null;

rockbtn.addEventListener('click', () => {
    humanChoice = 'rock';
    let computer = getComputerChoice();
    let computerChoice = computer.toLowerCase();
    playRound(humanChoice, computerChoice);

})

paperbtn.addEventListener('click', () => {
    humanChoice = 'paper';
    let computer = getComputerChoice();
    let computerChoice = computer.toLowerCase();
    playRound(humanChoice, computerChoice);
})

scissorsbtn.addEventListener('click', () => {
    humanChoice = 'scissors';
    let computer = getComputerChoice();
    let computerChoice = computer.toLowerCase();
    playRound(humanChoice, computerChoice);
})

let humanScore = 0;
let computerScore = 0;
let ties = 0;
let roundNumber = 0;

function playRound(humanChoice, computerChoice) {
    if (humanChoice === 'rock') {
        if (computerChoice === 'rock') {
            printWinner("It's a tie");
            ties++;
        }
        else if (computerChoice === 'paper') {
            printWinner('Computer Wins, paper beat rock');
            computerScore++;
        }
        else {
            printWinner('Player Wins, rock beat scissors');
            humanScore++;
        }
    }
    else if (humanChoice === 'paper') {

        if (computerChoice === 'rock') {
            printWinner("Player Wins, paper beat rock");
            humanScore++;
        }
        else if (computerChoice === 'paper') {
            printWinner("It's a tie");
            ties++;
        }
        else {
            printWinner('Computer Wins, scissors beat paper');
            computerScore++;
        }
    }
    else {

        if (computerChoice === 'rock') {
            printWinner("Computer Wins, rock beat scissors");
            computerScore++;
        }
        else if (computerChoice === 'paper') {
            printWinner("Player Wins, scissors beat paper");
            humanScore++;
        }
        else {
            printWinner("It's a tie");
            ties++;
        }
    }


    userWinsText.innerHTML = `User Wins: ${humanScore}`;
    botWinsText.innerHTML = `Bot Wins: ${computerScore}`;
    tieText.innerHTML = `Ties: ${ties}`;
    roundNumber++;
    roundCounterText.innerHTML = `Round: ${roundNumber}`;
}


function printWinner(text) {
    roundWinnerText.innerHTML = text; 
}