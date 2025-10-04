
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