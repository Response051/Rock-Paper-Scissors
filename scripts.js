// console.log("hello, js")
// i am building a rock paper and scissors game
// 1. first,get the computers choice randomly by initializing 3 separate variables
// 2.initialize the prompt to a user_get, to get the name of the game in strings.

// write a function that conditions the 2 outputs to give a winner, a loser or a tie.

const Paper = "paper";
const Rock = "rock";
const scissors = "scissors";

// this code gets effectively A Random input/variables
function getComputer() {
  let random = Math.floor(Math.random() * 3);
  if (random === 1) {
    return Paper;
  } else if (random === 2) {
    return Rock;
  } else {
    return scissors;
  }
}

// this code consol-log the getComputer choice.
console.log(getComputer());

// this code gets effectively the player input/variables
let getHuman = () => {
  let enter = prompt("Please Input your Guess", "");
  return enter;
};

// This code plays a Round of the game and consol out a winner or a loser
function PlayRound(humanScore = 0, computerScore = 0) {
  // this code gets any inputted string to become lowercase
  let player = getHuman().toLowerCase();

  if (player === "scissors" && getComputer() === "scissors") {
    console.log("Its A Tie!");
  } else if (player === "rock" && getComputer() === "scissors") {
    humanScore++;
    console.log(`your points is ${humanScore}`);
    console.log("You WON!, Computer LOST!");
  } else if (player === "scissors" && getComputer() === "paper") {
    humanScore++;
    console.log("You WON!, Computer LOST!");
    console.log(`your points is ${humanScore}`);
  } else if (player === "paper" && getComputer() === "rock") {
    humanScore++;
    console.log("You WON!, Computer LOST!");
    console.log(`your points is ${humanScore}`);
  } else if (player === "") {
    computerScore++;
    console.log("NO Value, You LOST, Computer WON!");
    console.log(`Computer points is ${computerScore}`);
  } else {
    computerScore++;
    console.log("You LOST, Computer WON!");
    console.log(`Computer points is ${computerScore}`);
  }
  // if (player) {
  //   totalScore = +humanScore;
  // } else {
  //   totalScore = +computerScore;
  // }
}

// this code loops through the game 5times

function PlayGame(n) {
  for (n = 1; n <= 5; n++) {
    getHuman();
    getComputer();
    PlayRound();
  }
}
// PlayGame();

// Issues; i want to log out the total result of the game and make the getHuman() function
// to prompt just five times as stated in the loop.
// the prompt alerts 10 times and give the result for 5times.
