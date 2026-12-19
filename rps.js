const  player = "scissors";
const computer = "rock";

if (player === computer) {
    console.log("Draw");

    
} else if (
    (player === "rock" && computer === "scissors") || 
    (player === "paper" && computer === "rock")||
    (player === "scissors" && computer === "paper")
 ) {
    console.log("You win")
} else {
    console.log("Computer wins")

    
}