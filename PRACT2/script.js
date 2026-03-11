
///////// ////  Counter ////////////////////////
let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")

let count = 0

function increments() {
    count = count + 1
    countEl.innerText = count
}

function save(){
    let countstr = count+' - '
    saveEl.textContent += countstr
    count = 0
    countEl.innerText = count
}


////////////  calculator ///////////////////
let num1 = 8
let num2 = 2
document.getElementById("num1-el").textContent = num1
document.getElementById("num2-el").textContent = num2

let a = document.getElementById("sum-el")
function addition(){
  let res = num1+num2
  a.textContent="sum: "+res
}
function subtraction(){
  let res = num1-num2
   a.textContent="sum: "+res
}
function mul(){
  let res = num1*num2
   a.textContent="sum: "+res
}
function div(){
  let res = num1/num2
   a.textContent="sum: "+res
}

///////////// Black Jcak Game Code ////////////////

let firstCard = 10
let secondCard = 7
let sum = firstCard + secondCard
let hasBlackJack = false
let isAlive = true
let message = ""

let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById('sumnum')
let cardsEl = document.getElementById("cards-el")

function gamecode() {
  
    if (sum <= 20) {
        message = "Do you want to draw a new card?"
    } else if (sum === 21) {
        message = "Wohoo! You've got Blackjack!"
        hasBlackJack = true
    } else {
        message = "You're out of the game!"
        isAlive = false
    }
    messageEl.textContent = message
    sumEl.textContent = "sum: "+sum
    cardsEl.textContent = "Cards: "+firstCard+" , "+secondCard
}

function newCard(){
    let tcard = 1
    sum = sum+tcard
    gamecode()
}


///////////////
 let skills = ['sql','python','numpy']

 for (let i=0;i<skills.length;i++){
    console.log(i)
 }