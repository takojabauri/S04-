// console.log(Boolean(0));         // false
// console.log(Boolean("0"));       // true 
// console.log(Boolean(""));        // false
// console.log(Boolean(" "));       // true
// console.log(Boolean(-1));        // true 
// console.log(Boolean(null));      // false
// console.log(Boolean(undefined)); // false
// console.log(Boolean(NaN));       // false
// console.log(Boolean("false"));   // true
// console.log(Boolean(3.14));      // true
// console.log(Boolean(false));    // false

const username = "";
const promoCode = "WINTER";
const ageText = "abc";
 
// if (username === "") {
//     console.log("Please enter a username")
    
// } else {
//     console.log(`hello, ${username}`)
    
// // }
// if (promoCode !== "") {
//     console.log(`Promo ${promoCode} applied.`);
    
// } else {
    
// }
const age = Number(ageText)

if (ageText.trim() === "" || Number.isNaN(age)) { 
    console.log("Age must be a number") }
    else {
        console.log(`Age saved: ${age}`)
        
    }


