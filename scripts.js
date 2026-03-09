// console.log("hello, js")
// i am building a rock paper and scissors game
// 1. first,get the computers choice randomly by initializing 3 separate variables
// 2.initialize the prompt to a user_get, to get the name of the game in strings.

// write a function that conditions the 2 outputs to give a winner, a loser or a tie.

const Paper = "paper"
const Rock = "rock"
const scissors = "scissors"

// this code gets effectively A Random input/variables
function getComputer(){
 let random = Math.floor(Math.random() * 3)
 if (random === 1){
    console.log(Paper)
 }else if (random === 2){
    console.log(Rock)
 }else( console.log(scissors))
    
}
getComputer()

