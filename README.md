# Rock Paper Scissors Game 🪨📄✂️

## Overview

A modern, web-based Rock–Paper–Scissors game built with **HTML, CSS, and JavaScript**.  
The game follows a simple “first to 5 points wins” rule, but is implemented with
an emphasis on **modular design** and **separation of concerns** rather than visual complexity.

---

## Why this project exists

This project is **not** about building a flashy Rock–Paper–Scissors game.

It was built as a personal exploration of what *vanilla JavaScript* can do when
treated as a system rather than a collection of scripts.

The goal was to:
- practice modular design using ES modules
- understand how far clean separation of concerns can go without frameworks
- experiment with structuring domain logic independently from the UI

The minimal UI is intentional, allowing the focus to stay on architecture,
state ownership, and API boundaries rather than visual polish.

The resulting architecture reflects lessons learned during the process rather than a predefined blueprint.

---

## 🧠 Engineering Focus

This project focuses on **how** the game is built, not just **what** it does.

Key engineering goals:

- Isolate game rules and state from the DOM
- Treat JavaScript as a system of modules, not inline scripts
- Expose a small, intention-revealing public API
- Keep UI code declarative and event-driven
- Make the core logic reusable outside the browser

---

## 🏗️ Architecture Overview

```
script.js (app orchestrator)
  ├─ handles user events
  ├─ updates the DOM
  └─ calls the game engine API

rps-engine.js (domain logic)
  ├─ owns game state
  ├─ enforces game rules
  └─ exposes a small public API
```

**Key idea:**  
The UI never implements game rules.  
All decisions flow through the engine’s public interface.

---

## 🧩 Design Decisions

### 1. Engine-first design
The game logic lives in a standalone module (`rps-engine.js`) that:
- contains all rules
- owns all score state
- exposes only the methods needed by the UI
- returns derived values (snapshots) instead of exposing internal state directly

This allows the engine to be reused in other environments (CLI, tests, different UIs).

---

### 2. Thin UI orchestration layer
`script.js` acts as an orchestrator:
- listens for user events
- calls engine methods
- updates the DOM based on returned results

It does **not**:
- calculate winners
- manage score logic
- duplicate game rules

---

### 3. Event delegation for interaction
A single event listener handles all game interactions, keeping the UI layer:
- scalable
- easy to extend
- decoupled from individual buttons

---

### 4. Minimal visuals by design
The visual layer is intentionally simple to:
- reduce noise
- make architectural decisions easy to inspect
- keep the project focused on structure over polish

---

## 🎯 Features

- Interactive gameplay (Rock, Paper, Scissors)
- Randomized computer opponent
- Round result feedback with emoji
- Running score tracking
- Game-over detection at 5 points
- Reset and replay functionality
- Accessible updates via ARIA live regions
- Responsive layout for desktop and mobile

---

## 🖥️ Demo

Live demo:<a href="https://ridd418.github.io/rps-game/" target="_blank" rel="noopener noreferrer"> https://ridd418.github.io/rps-game/</a>

---

## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript (ES modules)

---

## 📂 Installation

1. Clone the repository:

```bash
git clone https://github.com/ridd418/rps-game.git
cd rps-game
```

2. Install **Docker** and **Docker Compose**

3. Run the project:

```bash
docker compose up -d
```

4. Open <a href="http://localhost:4000/" target="_blank" rel="noopener noreferrer">http://localhost:4000</a> in your browser

**Clean up:**

```bash
docker compose down
```

---

## 📸 Screenshots

![screenshot](media/screenshot.png)

---

## 📝 License

This project is licensed under the **MIT License**. See [LICENSE](LICENSE) for details.
