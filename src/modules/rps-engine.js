// Static Data
const hands = [
    { name: "rock", emoji: "🪨" },
    { name: "paper", emoji: "📄" },
    { name: "scissors", emoji: "✂️" },
]

const winMap = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper",
}

const startGame = () => {

    // Game Variables
    const scoreCard = { player : 0, computer: 0 }

    // Helper Functions
    const getComputerHand = () => hands[Math.floor(Math.random() * hands.length)]

    const resetGame = () => {
        scoreCard.player = 0
        scoreCard.computer = 0
    }

    // Methods
    const compareHand = (playerHand) => {
        const compHand = getComputerHand()
        const playHand = hands.find(hand => hand.name === playerHand)

        if (playerHand === compHand.name) {
            return { playerHand : playHand, computerHand : compHand, result : "It's a Draw! 🔄" }
        } else if (winMap[playerHand] === compHand.name) {
            scoreCard.player++
            return { playerHand : playHand, computerHand : compHand, result : "You 🫵" }
        } else {
            scoreCard.computer++
            return { playerHand : playHand, computerHand : compHand, result : "Computer 🤖" }
        }
    }

    const checkGameOver = () => {
        if (scoreCard.player >= 5 || scoreCard.computer >= 5) {
            const finalWinner = Object.keys(scoreCard).reduce((a, b) => scoreCard[a] > scoreCard[b] ? a : b)
            return { isOver : true, msg : finalWinner === 'player' ? 'You 🫵 Won! 🎉 Hooray!' : 'Computer 🤖 Won! 😔 Womp! Womp!' }
        }
        return { isOver : false }
    }

    const getScore = () => ({ player : `🫵: ${scoreCard.player}`, computer : `🤖: ${scoreCard.computer}` })

    return { compareHand, checkGameOver, getScore, resetGame }
}

export default startGame