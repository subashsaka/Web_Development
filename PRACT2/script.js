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


//calculator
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