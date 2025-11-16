let userScore = 0;
let compScore = 0;

function play(userChoice) {
    const choices = ["rock", "paper", "scissors"];
    const random = Math.floor(Math.random() * 3);
    const compChoice = choices[random];

    let result = "";

    if (userChoice === compChoice) {
        result = "It's a Tie!";
    } 
    else if (
        (userChoice === "rock" && compChoice === "scissors") ||
        (userChoice === "paper" && compChoice === "rock") ||
        (userChoice === "scissors" && compChoice === "paper")
    ) {
        result = "You Win! 🎉";
        userScore++;
    } 
    else {
        result = "You Lose! 😢";
        compScore++;
    }

    document.getElementById("result").textContent =
        `You picked ${userChoice}. Computer picked ${compChoice}. → ${result}`;

    document.getElementById("userScore").textContent = userScore;
    document.getElementById("compScore").textContent = compScore;
}
