const computerChoiceDisplay = document.getElementById('comp-choice')
const userChoiceDisplay = document.getElementById('user-choice')
const resultDisplay = document.getElementById('result')
const possibleChoices = document.querySelectorAll('button')

let userChoice
let computerChoice
let result

possibleChoices.forEach(possibleChoices => possibleChoices.addEventListener('click', (e) =>{
    userChoice = e.target.id
    userChoiceDisplay.innerHTML = userChoice
    generateComputerChoice()
    getResult()
}))


function generateComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3) + 1
    console.log(randomNumber)

    if(randomNumber === 1){
        computerChoice = 'ROCK'
    }
    if(randomNumber === 2){
        computerChoice = 'SCISSORS'
    }
    if(randomNumber === 3){
        computerChoice = 'PAPER'
    }
    computerChoiceDisplay.innerHTML = computerChoice
}

function getResult() {
    if(computerChoice === userChoice){
        result = "ITS A DRAW"
    }
    if(computerChoice === 'ROCK' && userChoice === 'PAPER'){
        result = "USER WINS!!"
    }
    if(computerChoice === 'ROCK' && userChoice === 'SCISSORS'){
        result = "COMPUTER WINS!!"
    }
    if(computerChoice === 'SCISSORS' && userChoice === 'PAPER'){
        result = "COMPUTER WINS!!"
    }
    if(computerChoice === 'SCISSORS' && userChoice === 'ROCK'){
        result = "USER WINS!!"
    }
    if(computerChoice === 'PAPER' && userChoice === 'ROCK'){
        result = "COMPUTER WINS!!"
    }
    if(computerChoice === 'PAPER' && userChoice === 'SCISSORS'){
        result = "USER WINS!!"
    }

    resultDisplay.innerHTML = result
}