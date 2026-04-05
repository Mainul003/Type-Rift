# ⚡ TypeRift — Arcade Typing Game

> Words fall. You blast. The rift opens.

## Project Structure

```
typerift-project/
│
├── index.html   ← HTML structure & all screens
├── style.css    ← All styles, animations, variables
├── game.js      ← All game logic, word list, mechanics
└── README.md    ← This file
```

## How to Run

No server needed. Just open `index.html` in any browser.

```
Double-click  index.html  →  TypeRift opens instantly
```

Works in Chrome, Firefox, Edge, Safari.

---

## How to Play

| Action | Result |
|--------|--------|
| Type a word | Letters highlight on matching words on screen |
| Press **Enter** | Blasts the matching word off the screen |
| Wrong word + Enter | Input clears instantly, combo drops by 1 |
| Word reaches bottom | Lose 1 life |
| 0 lives left | Game over |

---

## Difficulty Levels

| Level  | Speed     | Spawn Rate | Word Length |
|--------|-----------|------------|-------------|
| Easy   | Slow      | 2.4 s      | 2–4 letters |
| Normal | Medium    | 1.7 s      | 2–6 letters |
| Hard   | Fast      | 1.2 s      | 3–8 letters |
| Insane | Very fast | 0.8 s      | 4–12 letters|

---

## Scoring

- **Base points** = word length × 10
- **Combo multiplier** applied on each blast (max ×8)
- Chain correct words to build your combo
- Wrong submissions reset combo by 1

---

## Game Over Stats

| Stat | Description |
|------|-------------|
| Score | Total points earned |
| Words Blasted | Correct words typed |
| Best Combo | Highest combo multiplier reached |
| WPM | Words per minute |
| Wrong Submissions | Times you hit Enter on a non-existent word |

---

## Tech Stack

- Pure HTML5, CSS3, Vanilla JavaScript
- No frameworks, no build tools, no dependencies
- Google Fonts: Orbitron + Share Tech Mono
- Runs 100% offline after first font load
