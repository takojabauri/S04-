const age = 16;
const movieRating = "16+";
const seatType = "vip";
const day = "Tue";
const studentCard = true;
const balance = 30;
let minAge;
switch(movieRating) {
    case "0+": 
         minAge = 0 ;
         break
    case "12+":
            minAge = 12 ;
            break
    case "16+" :
            minAge = 16 ;
            break
    default: minAge = 18; 
    break

}
if (age < minAge) {
    console.log(`Sorry, this movie is ${movieRating}`)

}
else { 
    let price; 
    switch (seatType)  {
        case "standard":
            price = 12;
            break
        case "vip":
            price = 18;
              break;
        case "sofa":
            price = 25;
            break
        default:
            price = 12;
            break;
    }
    const dayDiscount = day === "Tue" || day === "Wed" ? 4 : 0;
    const studentDiscount = studentCard ? 2 : 0;
    const finalPrice = Math.max(0, price - dayDiscount - studentDiscount);

    if (balance >= finalPrice) {
        const remainingBalance = balance - finalPrice;
            console.log(`Ticket bought (${seatType}). Total: ${finalPrice}. Balance left: ${remainingBalance}`);
  } else {
        const missing = finalPrice - balance;
            console.log(`Not enough balance. Need ${missing} more.`);
  }
}
