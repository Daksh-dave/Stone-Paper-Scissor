# 🪨📄✂️ Stone Paper Scissor Game

A vibrant, interactive web application for playing the classic **Stone Paper Scissor (Rock Paper Scissors)** game against an automated computer system! Built with **HTML5, CSS3, and Vanilla JavaScript**.

---

## 📌 Game Description

Stone Paper Scissor is a classic decision game played between a user and a computer AI.
- 🪨 **Rock** beats **Scissors** (crushes scissors)
- 📄 **Paper** beats **Rock** (covers rock)
- ✂️ **Scissors** beats **Paper** (cuts paper)

The application tracks real-time scores for both the User and the Computer and displays animated result banners for Wins, Losses, and Draws.

---

## 🛠️ Features

- 🎮 **Interactive Gameplay**: Pick your move by clicking stylized option cards.
- 🤖 **Automated Computer Opponent**: Computer generates a random move using `Math.random()`.
- 📊 **Real-time Scoreboard**: Dynamic score tracking for User vs. System.
- 🎨 **Outcome Animations**:
  - 🏆 **User Win**: Green banner with a vertical `bounce` animation.
  - 🤖 **Computer Win**: Red/Orangeroot banner with a horizontal `shake` animation.
  - 🤝 **Draw**: Yellow banner with a `pulse` scale animation.
- 🔄 **Reset Feature**: Clear scores and reset the board anytime with a dedicated reset button.

---

## 🧠 Concepts and Logic Behind the Code

### 1. 🧮 JavaScript Logic (`script.js`)

#### A. Computer Move Generation
The computer choice is calculated using pseudo-random number generation:
```javascript
let num = Math.floor(Math.random() * 3);
if (num % 3 === 0) compSelect = "scissor";
else if (num % 3 === 1) compSelect = "paper";
else compSelect = "rock";
```

#### B. Game Decision Logic
The outcome is determined in `playGame(userSelect)` using relational rule checks:
- **Computer Win Conditions**:
  - Computer: `scissor` vs User: `paper`
  - Computer: `paper` vs User: `rock`
  - Computer: `rock` vs User: `scissor`
- **Draw Condition**:
  - `userSelect === compSelect`
- **User Win Condition**:
  - All remaining non-draw cases default to a User victory!

#### C. Score & Banner State Handler (`msg()`)
Depending on the game outcome, `msg()` modifies DOM elements:
- **Draw** (`parity === 1`): Sets background color `#ffd60a` and applies the `@keyframes pulse` animation.
- **User Win** (`userParity > compParity`): Sets background color `green`, increments `userScore`, and applies the `@keyframes bounce` animation.
- **System Win**: Sets background color `orangered`, increments `compScore`, and applies the `@keyframes shake` animation.

---

### 2. 🎨 CSS Concepts & Animations (`style.css`)

#### A. Keyframe Animations
- **Bounce Animation (`@keyframes bounce`)**: Translates the result banner vertically up and down (`translateY(-60px)`).
- **Shake Animation (`@keyframes shake`)**: Shakes the result banner side-to-side (`translateX(-70px)` to `70px`).
- **Pulse Animation (`@keyframes pulse`)**: Scales the banner size ($1.0 \rightarrow 1.4 \rightarrow 1.0$).

#### B. Tactile 3D Button Effects
- Interactive choice buttons (`.imga`) use 3D translations on click:
```css
#paper:active, #rock:active, #scissor:active {
    background-color: #70e000;
    box-shadow: 2px 6px 6px #008000;
    transform: translate3d(4px, 6px, 8px);
}
```

---

## 🚀 How to Run

1. Open `index.html` in any web browser (Google Chrome, Edge, Firefox).
2. Click on **Stone**, **Paper**, or **Scissor**.
3. Watch the scoreboard update and enjoy!
