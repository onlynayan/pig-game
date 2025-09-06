# Pig Game 🎲🐷

A modern, interactive, and visually enhanced implementation of the classic "Pig Dice Game" built using **HTML**, **CSS**, and **JavaScript**. This project features modal-based UI, player name customization, keyboard controls, high score tracking, and engaging dice animations — all stored locally for a persistent experience.

## 🔗 Live Demo

🎮 [Play Pig Game on Netlify](https://pig-rollz.netlify.app)

## 🧠 Game Rules

- Two players take turns.
- On each turn, a player rolls a dice:
  - If the dice shows a number other than 1, that number is added to the **current score**.
  - If the dice shows a 1, the **current score resets**, and the turn passes to the other player.
- A player can choose to **Hold**:
  - Their current score is added to the **total score**
  - Then the turn passes to the next player.
- First player to reach or exceed the **target win score** (default 20, customizable) **wins**.

## ✨ Features

- 🎮 Custom player names and target win score input before starting.
- 🖱️ Fully functional UI buttons: Roll 🎲, Hold 📥, New Game 🔄.
- 💾 Persistent state: Player names, target score, and high score are saved using `localStorage`.
- 🎉 Game over modal with winner name and high score display.
- 🎹 Keyboard support:
  - `Space` → Roll dice
  - `Enter` → Hold score
  - `Escape` → Reset game
- 🔊 Audio feedback (dice roll and win sound) using Web Audio API.
- 📱 Mobile responsive design with styled modals and dynamic dice images.

## 📁 Project Structure

```
pig-game/
│
├── index.html         # Main game layout and modals
├── style.css          # All styles, animations, responsive design
├── script.js          # Game logic, DOM manipulation, audio, localStorage
├── dice-1.png to dice-6.png  # Dice face images
└── README.md          # This file
```

## 🛠️ Setup & Run

1. Clone this repo or download the ZIP.
2. Open `index.html` in your browser.
3. Enjoy the game locally!

> ⚠️ No build tools or servers needed – pure front-end project.

## 🙌 Credits

Built with ❤️ by Nayan Das Design inspired by Jonas Schmedtmann’s Pig Game – improved with full modals, sounds, and persistence.

---

Have fun playing, and don't forget to roll smart 😉
