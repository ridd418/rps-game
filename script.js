document.addEventListener("DOMContentLoaded", () => {
    console.log("App ready!")
    // Your logic goes here

    const rockBtn = document.getElementById('rock-btn')
    const paperBtn = document.getElementById('paper-btn')
    const scissorBtn = document.getElementById('scissor-btn')
    const youEL = document.getElementById('you')
    const computerEl = document.getElementById('computer')
    const winnerEl = document.getElementById('winner')
    const scoreYouEl = document.getElementById('score-you')
    const scoreComputerEl = document.getElementById('score-computer')
    const restBanner = document.getElementById('score-reset')
    const btnRack = document.getElementById('button-rack')
    const roundWinner = document.getElementById('round-winner')


    const handArray = ['🪨', '📄', '✂️']
    const drawMsg = 'Its a Draw!🔄'
    const youWinMsg = 'Winner🥳: You🫵'
    const computerWinMsg = 'Winner😔: Computer🤖'
    let cHand = ''
    let scoreYou = 0
    let scoreComputer = 0


    function computerHand() {
        const rndInt = Math.floor(Math.random() * handArray.length)
        // console.log('chand = ' + handArray[rndInt])
        cHand = handArray[rndInt]
    }

    function triggerReset(){
        restBanner.style.display = 'block'
        btnRack.style.display = 'none'
        if (scoreYou > scoreComputer){
            roundWinner.textContent = `You🫵 won by ${scoreYou} points!🥳`
        }else{
            roundWinner.textContent = `Computer🤖 won by ${scoreComputer} points!😔`
        }
        document.getElementById('reset-routund-btn').addEventListener('click', function(){
            restBanner.style.display = 'none'
            btnRack.style.display = 'block'
            scoreYou = 0
            scoreComputer = 0
            scoreYouEl.textContent = `You🫵: ${scoreYou}`
            scoreComputerEl.textContent = `Computer🤖: ${scoreComputer}`
            winnerEl.textContent = "Winner:"
        })
    }

    function scoreUpdate(){
        if (scoreYou >= 5 || scoreComputer >= 5){
            triggerReset()
        }
            
    }

    function play(hand) {
        if (scoreYou < 5 && scoreComputer < 5){
            computerHand()
            if (hand === '🪨' && cHand === '🪨'){
                // console.log(hand)
                youEL.textContent = `You🫵: ${hand}`
                computerEl.textContent = `Computer🤖: ${cHand}`
                winnerEl.textContent = drawMsg
            }else if (hand === '🪨' && cHand === '📄'){
                // console.log(hand)
                youEL.textContent = `You🫵: ${hand}`
                computerEl.textContent = `Computer🤖: ${cHand}`
                winnerEl.textContent = computerWinMsg
                scoreComputer ++
                scoreComputerEl.textContent = `Computer🤖: ${scoreComputer}`
                scoreUpdate()
            }else if (hand === '🪨' && cHand === '✂️'){
                // console.log(hand)
                youEL.textContent = `You🫵: ${hand}`
                computerEl.textContent = `Computer🤖: ${cHand}`
                winnerEl.textContent = youWinMsg
                scoreYou ++
                scoreYouEl.textContent = `You🫵: ${scoreYou}`
                scoreUpdate()
            }else if (hand === '📄' && cHand === '📄'){
                // console.log(hand)
                youEL.textContent = `You🫵: ${hand}`
                computerEl.textContent = `Computer🤖: ${cHand}`
                winnerEl.textContent = drawMsg
            }else if (hand === '📄' && cHand === '✂️'){
                // console.log(hand)
                youEL.textContent = `You🫵: ${hand}`
                computerEl.textContent = `Computer🤖: ${cHand}`
                winnerEl.textContent = computerWinMsg
                scoreComputer ++
                scoreComputerEl.textContent = `Computer🤖: ${scoreComputer}`
                scoreUpdate()
            }else if (hand === '📄' && cHand === '🪨'){
                // console.log(hand)
                youEL.textContent = `You🫵: ${hand}`
                computerEl.textContent = `Computer🤖: ${cHand}`
                winnerEl.textContent = youWinMsg
                scoreYou ++
                scoreYouEl.textContent = `You🫵: ${scoreYou}`
                scoreUpdate()
            }else if (hand === '✂️' && cHand === '✂️'){
                // console.log(hand)
                youEL.textContent = `You🫵: ${hand}`
                computerEl.textContent = `Computer🤖: ${cHand}`
                winnerEl.textContent = drawMsg
            }else if (hand === '✂️' && cHand === '🪨'){
                // console.log(hand)
                youEL.textContent = `You🫵: ${hand}`
                computerEl.textContent = `Computer🤖: ${cHand}`
                winnerEl.textContent = computerWinMsg
                scoreComputer ++
                scoreComputerEl.textContent = `Computer🤖: ${scoreComputer}`
                scoreUpdate()
            }else if (hand === '✂️' && cHand === '📄'){
                // console.log(hand)
                youEL.textContent = `You🫵: ${hand}`
                computerEl.textContent = `Computer🤖: ${cHand}`
                winnerEl.textContent = youWinMsg
                scoreYou ++
                scoreYouEl.textContent = `You🫵: ${scoreYou}`
                scoreUpdate()
            }
        }
    }

    rockBtn.addEventListener('click', function(){
        
        play('🪨')
    })

    paperBtn.addEventListener('click', function(){
        
        play('📄')
    })

    scissorBtn.addEventListener('click', function(){
        
        play('✂️')
    })

})