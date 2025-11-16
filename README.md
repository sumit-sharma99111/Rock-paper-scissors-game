# 🎮 Rock – Paper – Scissors Game

A simple, clean and modern **Rock–Paper–Scissors** game built using **HTML, CSS and JavaScript**.

This project includes:
- ✔ Interactive UI  
- ✔ Scoreboard  
- ✔ Emojis (Rock 🪨, Paper 📄, Scissors ✂️)  
- ✔ Smooth hover animations  
- ✔ Clean & reusable JavaScript function  

Perfect project for beginners learning **JavaScript**, **DOM manipulation**, and **basic game logic**.

---

## 🚀 Demo

Choose Rock, Paper, or Scissors — the computer will pick a random move and the scoreboard updates live.

---

## 📁 Folder Structure

│── index.html
│── style.css
│── script.js

---

## 🛠️ Technologies Used

- **HTML5**
- **CSS3**
- **JavaScript (ES6)**

---

## 🧠 How the Game Works

- Player chooses Rock, Paper, or Scissors  
- Computer randomly selects one  
- Game checks:
  - 🪨 Rock beats Scissors  
  - 📄 Paper beats Rock  
  - ✂️ Scissors beats Paper  
- Score updates instantly  
- Result is shown on screen  

<img width="1860" height="895" alt="image" src="https://github.com/user-attachments/assets/c58977c3-900e-4ce5-b306-0d3b896950ce" />

---

## 🧩 Code Overview

### Core JavaScript Logic:

```javascript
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
}

 


