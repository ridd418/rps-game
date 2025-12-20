import startGame from "rps-engine"

document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const youEl = document.getElementById("you")
  const computerEl = document.getElementById("computer")
  const winnerEl = document.getElementById("winner")
  const scoreCardInnerEl = document.getElementById("score-card-inner")
  const chooseHandsEl = document.getElementById("choose-hand")
  const scoreResetEl = document.getElementById("score-reset")
  const clickDomain = document.getElementById("click-domain")

  // Initializing Game Engine
  const rps = startGame()

  const endGame = () => {
    const game = rps.checkGameOver()
    if (game.isOver) {
      chooseHandsEl.classList.add('hidden')
      scoreResetEl.classList.remove('hidden')
      scoreResetEl.querySelector('p').textContent = game.msg
    }
    return
  }

  const updateScore = () => {
    const score = rps.getScore()
    scoreCardInnerEl.innerHTML = `
        <span>${score.player}</span> &#124;
        <span>${score.computer}</span>
    `
    endGame()
  }

  const showResult = (playerHand) => {
    const result = rps.compareHand(playerHand)
  
    youEl.textContent = `${result.playerHand.emoji}`
    computerEl.textContent = `${result.computerHand.emoji}`
    winnerEl.textContent = result.result

    updateScore()
  }

  const reset = () => {
    chooseHandsEl.classList.remove('hidden')
    scoreResetEl.classList.add('hidden')

    youEl.textContent = ''
    computerEl.textContent = ''
    winnerEl.textContent = ''
    rps.resetGame()
    updateScore()
  }

  // Unified EventListener
  clickDomain.addEventListener('click', (e) => {
    const validClicks = ['rock', 'paper', 'scissors']
    const clicked = e.target.id
    if (validClicks.includes(clicked)) showResult(clicked)
    if (clicked === 'reset') reset()
  })

  updateScore()
})
