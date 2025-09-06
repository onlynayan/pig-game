'use strict';

// DOM Elements
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');
const score0El = document.getElementById('score--0');
const score1El = document.getElementById('score--1');
const diceEl = document.getElementById('diceEl');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');

const startModal = document.getElementById('startModal');
const gameOverModal = document.getElementById('gameOverModal');
const winnerText = document.getElementById('winnerText');
const highScoreText = document.getElementById('highScoreText');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const player1NameInput = document.getElementById('player1Name');
const player2NameInput = document.getElementById('player2Name');
const winScoreInput = document.getElementById('winScore');

const keyboardHint = document.querySelector('.keyboard-hint');

// Game State
let scores, currentScore, activePlayer, playing, winScore;
let playerNames = ['Player 1', 'Player 2']; // Default names

// Load persisted state
const loadPersistedState = function () {
  playerNames[0] = localStorage.getItem('pigGamePlayer1') || 'Player 1';
  playerNames[1] = localStorage.getItem('pigGamePlayer2') || 'Player 2';
  winScore = parseInt(localStorage.getItem('pigGameWinScore')) || 20;
  winScoreInput.value = winScore;
  player1NameInput.value = playerNames[0];
  player2NameInput.value = playerNames[1];
};

// Audio Context for simple sounds
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// Resume audio on first user interaction
const resumeAudio = function () {
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
};

// Initialize game state and UI
const init = function () {
  loadPersistedState(); // Ensure latest state
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  // Force update scores and currents to 0
  score0El.textContent = '0';
  score1El.textContent = '0';
  current0El.textContent = '0';
  current1El.textContent = '0';

  // Reset UI classes forcefully
  diceEl.classList.add('hidden');
  player0El.classList.remove('player--winner', 'player--active');
  player1El.classList.remove('player--winner', 'player--active');
  player0El.classList.add('player--active');

  // Update player names
  document.getElementById('name--0').textContent = playerNames[0];
  document.getElementById('name--1').textContent = playerNames[1];

  // Hide all modals and show hint
  startModal.classList.add('hidden');
  gameOverModal.classList.add('hidden');
  if (keyboardHint) keyboardHint.classList.remove('hidden');
};

// Switch to next player
const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = '0';
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
};

// Play simple roll sound (with error handling)
const playRollSound = function () {
  resumeAudio();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
  gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.1);
};

// Play win sound (with error handling)
const playWinSound = function () {
  resumeAudio();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  oscillator.frequency.setValueAtTime(600, audioCtx.currentTime);
  oscillator.frequency.linearRampToValueAtTime(
    1200,
    audioCtx.currentTime + 0.5
  );
  gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.5);
};

// Update high score
const updateHighScore = function (finalScore) {
  let highScore = parseInt(localStorage.getItem('pigGameHighScore')) || 0;
  if (finalScore > highScore) {
    localStorage.setItem('pigGameHighScore', finalScore);
    highScore = finalScore;
  }
  highScoreText.textContent = `High Score: ${highScore}`;
};

// Roll dice event
btnRoll.addEventListener('click', function () {
  resumeAudio();
  if (playing) {
    const dice = Math.trunc(Math.random() * 6) + 1;

    // Animate and set dice (with fallback text)
    diceEl.classList.remove('hidden');
    diceEl.classList.add('rolling');
    const imgSrc = `dice-${dice}.png`;
    const img = new Image();
    img.onload = () => {
      diceEl.src = imgSrc;
      diceEl.textContent = ''; // Clear fallback text
    };
    img.onerror = () => {
      diceEl.src = ''; // Clear broken image
      diceEl.textContent = dice.toString(); // Show number
    };
    img.src = imgSrc;

    setTimeout(() => {
      diceEl.classList.remove('rolling');
    }, 600); // Longer anim for fun

    playRollSound();

    if (dice !== 1) {
      currentScore += dice;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      switchPlayer();
    }
  }
});

// Hold score event
btnHold.addEventListener('click', function () {
  resumeAudio();
  if (playing) {
    scores[activePlayer] += currentScore;
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];

    if (scores[activePlayer] >= winScore) {
      playing = false;
      diceEl.classList.add('hidden');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');

      winnerText.textContent = `${playerNames[activePlayer]} Wins!`;
      updateHighScore(scores[activePlayer]);
      playWinSound();
      gameOverModal.classList.remove('hidden');
      if (keyboardHint) keyboardHint.classList.add('hidden');
    } else {
      switchPlayer();
    }
  }
});

// New game event - now shows start modal only if no persisted names
btnNew.addEventListener('click', function () {
  // Check if persisted names exist; if not, show start modal
  if (!localStorage.getItem('pigGamePlayer1')) {
    startModal.classList.remove('hidden');
  } else {
    init(); // Direct reset if configured
  }
  gameOverModal.classList.add('hidden');
  if (keyboardHint) keyboardHint.classList.add('hidden');
});

// Start game from modal (first time or reset config)
startBtn.addEventListener('click', function () {
  playerNames[0] = player1NameInput.value.trim() || 'Player 1';
  playerNames[1] = player2NameInput.value.trim() || 'Player 2';
  winScore = parseInt(winScoreInput.value) || 20;

  // Persist
  localStorage.setItem('pigGamePlayer1', playerNames[0]);
  localStorage.setItem('pigGamePlayer2', playerNames[1]);
  localStorage.setItem('pigGameWinScore', winScore);

  startModal.classList.add('hidden');
  init();
});

// Restart from game over modal - DIRECT RESET (no start modal)
restartBtn.addEventListener('click', function () {
  gameOverModal.classList.add('hidden');
  if (keyboardHint) keyboardHint.classList.remove('hidden');
  init(); // Direct call to init with persisted state
});

// Click outside modal to close (for start modal only, since game over now direct)
startModal.addEventListener('click', function (e) {
  if (e.target === startModal) {
    startModal.classList.add('hidden');
  }
});

// Keyboard controls
document.addEventListener('keydown', function (e) {
  if (
    startModal.classList.contains('hidden') &&
    gameOverModal.classList.contains('hidden') &&
    playing
  ) {
    if (e.key === ' ') {
      e.preventDefault();
      btnRoll.click();
    } else if (e.key === 'Enter') {
      btnHold.click();
    } else if (e.key === 'Escape') {
      btnNew.click();
    }
  }
});

// Initial setup
loadPersistedState();
if (!localStorage.getItem('pigGamePlayer1')) {
  startModal.classList.remove('hidden'); // Show first time
} else {
  init(); // Or start directly if configured
}

// Add keyboard hint if missing
if (!keyboardHint) {
  const hint = document.createElement('p');
  hint.classList.add('keyboard-hint');
  hint.textContent = 'Keyboard: Space = Roll, Enter = Hold, Escape = New Game';
  document.body.appendChild(hint);
}
