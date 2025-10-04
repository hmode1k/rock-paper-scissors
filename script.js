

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






function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === 'rock') {
            if (computerChoice === 'rock') {
                console.log("It's a tie")
            }
            else if (computerChoice === 'paper') {
                console.log('Computer Wins, paper beat rock');
                computerScore++;
            }
            else {
                console.log('Player Wins, rock beat scissors');
                humanScore++;
            }
        }
        else if (humanChoice === 'paper') {

            if (computerChoice === 'rock') {
                console.log("Player Wins, paper beat rock");
                humanScore++;
            }
            else if (computerChoice === 'paper') {
                console.log("It's a tie");
            }
            else {
                console.log('Computer Wins, scissors beat paper');
                computerScore++;
            }
        }
        else {

            if (computerChoice === 'rock') {
                console.log("Computer Wins, rock beat scissors");
                computerScore++;
            }
            else if (computerChoice === 'paper') {
                console.log("Player Wins, scissors beat paper");
                humanScore++;
            }
            else {
                console.log("It's a tie");
            }
        }
    }

    for (let i = 0; i < 5; i++) {
        let human = getHumanChoice();
        let humanSelection = human.toLowerCase();
        let computer = getComputerChoice();
        let computerSelection = computer.toLowerCase();
        playRound(humanSelection, computerSelection);
        console.log('Score: Human: ' + humanScore + ' Computer: ' + computerScore);
    }

    console.log('-------------------------------------');
    if (humanScore > computerScore) {
        console.log('Human Wins The Game');
    }
    else if (humanScore < computerScore) {
        console.log('Computer Wins The Game');
    }
    else {
        console.log("Nobody Win It's A Tie");
    }

}

playGame();
