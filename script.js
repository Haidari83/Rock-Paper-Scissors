let $ = document

let rock = $.querySelector('.rock')
let paper = $.querySelector('.paper')
let scissors = $.querySelector('.scissors')
let result = $.querySelector('.result')
let resulCounter = $.querySelector('.resultCounter')
let counter = 0
let winsTimes = 0
let loseTimes = 0
let equalTimes = 0

function rockFun() {
  counter ++

  const randomNum = Math.random()

  let computerMove = ''
  if(randomNum > 0 && randomNum < 1/3){
    computerMove = 'Rock'
    equalTimes++
    result.textContent = `You select Rock, Computer select ${computerMove}, You equal`
  }
  else if(randomNum > 1/3 && randomNum < 2/3){
    loseTimes++
    computerMove = 'Paper'
    result.textContent = `You select Rock, Computer select ${computerMove}, You lose`
  }
  else{
    winsTimes++
    computerMove = 'Scissors'
    result.textContent = `You select Rock, Computer select ${computerMove}, You win`
  }
  resulCounter.textContent = `You win ${winsTimes}, You lose ${loseTimes}, You equal ${equalTimes}`
}

function paperFun() {
  counter ++

  const randomNum = Math.random()
  let computerMove = ''
  if(randomNum > 0 && randomNum < 1/3){
    computerMove = 'Rock'
    winsTimes++
    result.textContent = `You select Paper, Computer select ${computerMove}, You Win`
  }
  else if(randomNum > 1/3 && randomNum < 2/3){
    equalTimes++
    computerMove = 'Paper'
    result.textContent = `You select Paper, Computer select ${computerMove}, You Equal`
  }
  else{
    loseTimes++
    computerMove = 'Scissors'
    result.textContent = `You select Paper, Computer select ${computerMove}, You Lose`
  }
  resulCounter.textContent = `You win ${winsTimes}, You lose ${loseTimes}, You equal ${equalTimes}`
}

function scissorsFun() {
  counter ++

  const randomNum = Math.random()
  
  let computerMove = ''
  if(randomNum > 0 && randomNum < 1/3){
    computerMove = 'Rock'
    loseTimes++
    result.textContent = `You select Scissors, Computer select ${computerMove}, You Lose`
  }
  else if(randomNum > 1/3 && randomNum < 2/3){
    winsTimes++
    computerMove = 'Paper'
    result.textContent = `You select Scissors, Computer select ${computerMove}, You Win`
  }
  else{
    equalTimes++
    computerMove = 'Scissors'
    result.textContent = `You select Scissors, Computer select ${computerMove}, You Equal`
  }
  resulCounter.textContent = `You win ${winsTimes}, You lose ${loseTimes}, You equal ${equalTimes}`
}

