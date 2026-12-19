//ადამიანი ცხელ ხაზზე რეკავს და ტელეფონზე ციფრს აჭერს. ციფრი ტექსტად მოდის.
// "1": Your balance
//  "2": Internet packages
// "3": Talk to an operator
// "0": Main menu again
//სხვა ნებისმიერი unknown key, try again

// const key = "2"
// function pressKey(key) {
//     switch (key) {
//         case "1":
//             console.log("your balance")
//              break; 
//         case "2":
//             console.log("Internet packages")
//             break;
//         case "3":
//             console.log("Talk To an operator")
//              break
//         case "0":
//             console.log("Main menu again")
//             break
//         default:
//             console.log("Unknown key, try again")
        
//     }
// }
// pressKey("2");

const month = "Jan";

function season(month) {
  switch (month) {
    case "Dec":
    case "Jan":
    case "Feb":
      console.log("Winter");
      break;
    case "Mar":
    case "Apr":
    case "May":
      console.log("Spring");
      break;
    case "Jun":
    case "Jul":
    case "Aug":
      console.log("Summer");
      break;
    case "Sep":
    case "Oct":
    case "Nov":
      console.log("Autumn");
      break;
    default:
      console.log("No such month");
  }
}

season(month); // Winter
season("Apr"); // Spring
season("Aug"); // Summer
season("Oct"); // Autumn
season("jan"); // No such month