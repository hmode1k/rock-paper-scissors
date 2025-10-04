
function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {

    let choice = getRandomInt(3);
    switch (choice) {
        case 0:
            return 'rock';
        case 1:
            return 'paper';
        case 2:
            return 'scissors';
    }
}