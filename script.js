
let score = {
    wins: 0,
    losses: 0,
    draws: 0
};

const rules = {
    rock: ["scissors", "lizard"],
    paper: ["rock", "spock"],
    scissors: ["paper", "lizard"],
    lizard: ["spock", "paper"],
    spock: ["scissors", "rock"]
};

function play(userChoice) {
    const choices = Object.keys(rules);
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    document.getElementById("user-choice").innerText = userChoice.toUpperCase();
    document.getElementById("computer-choice").innerText = computerChoice.toUpperCase();

    const outcomeElement = document.getElementById("outcome");

    if (userChoice === computerChoice) {
        outcomeElement.innerText = "DRAW!";
        outcomeElement.style.color = "#f1c40f";
        score.draws++;
        document.getElementById("draws").innerText = score.draws;
    } else if (rules[userChoice].includes(computerChoice)) {
        outcomeElement.innerText = "YOU WIN!";
        outcomeElement.style.color = "#2ecc71";
        score.wins++;
        document.getElementById("wins").innerText = score.wins;
    } else {
        outcomeElement.innerText = "YOU LOSE!";
        outcomeElement.style.color = "#e74c3c";
        score.losses++;
        document.getElementById("losses").innerText = score.losses;
    }
}

function resetGame() {
    score = { wins: 0, losses: 0, draws: 0 };
    document.getElementById("wins").innerText = "0";
    document.getElementById("losses").innerText = "0";
    document.getElementById("draws").innerText = "0";
    document.getElementById("user-choice").innerText = "-";
    document.getElementById("computer-choice").innerText = "-";
    document.getElementById("outcome").innerText = "Pick your weapon!";
    document.getElementById("outcome").style.color = "white";
}