const pinCorrect = true;
const balance = 120;
const cashout = 200

if (pinCorrect === true) {
    if(balance >= cashout) {
        console.log(`take your cash: ${cashout} Gel, left on card: ${balance - cashout} Gel`)

    } else {
        console.log("Not enough money")

    }
    
} else  { 
    console.log("Wrong Pin")

    
}