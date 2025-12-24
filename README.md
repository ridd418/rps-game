# Rock Paper Scissors Game 🪨📄✂️

## Overview
A modern, web-based Rock–Paper–Scissors game built with **HTML, CSS, and JavaScript**.  
This project demonstrates clean separation of concerns, modular JavaScript using ES modules, and a responsive, accessible UI. The game is designed as a "first to 5 points wins" challenge.

---

## 🎯 Features

- **Interactive Gameplay:** Choose between Rock, Paper, or Scissors.  
- **Computer Opponent:** Randomized computer choices for fair gameplay.  
- **Round Results:** Displays round winner with emoji feedback.  
- **Score Tracking:** Dynamic, running score for player and computer.  
- **Game Over Logic:** First to reach 5 points triggers a game-over screen.  
- **Reset Functionality:** Reset the game and play again.  
- **Accessibility:** ARIA live regions announce results for screen readers.  
- **Responsive Design:** Works on desktop and mobile devices.  

---

## 🖥️ Demo

Check out the live demo:
<a href="https://ridd418.github.io/rps-game/" target="_blank" rel="noopener noreferrer">
  Live Demo
</a>

---

## 🛠️ Tech Stack

- HTML5
- CSS3 (with responsive and modern styling)
- JavaScript (ES6 modules)

---

## 📂 Installation

1. Clone the repository:

    ```bash
    git clone https://github.com/ridd418/rps-game.git
    cd rps-game
    ```

2. Install `Docker` and `Docker Compose` if not already installed

3. Deploy using docker (from the project folder):

    ```bash
    docker compose up -d
    ```

4. Open `http://localhost:4000/` in your browser.

That's it!

Tip: You can change the host `port` map in the the `compose.yaml` to what ever you like.

Example:

```yaml
    ports:
      - "<your port here>:80"
```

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

---

