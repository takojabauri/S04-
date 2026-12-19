const temp = 12;
if (temp < 0 )  { 
    console.log(`temp: ${temp} freezing: hat + gloves`)

    
} else if (temp >=0 && temp <=9) { 
    console.log(`temp: ${temp} Cold: warm Jacket`)

    
} else if (temp >=10 && temp <=19) {
    console.log(`temp: ${temp} cool: light jacket`)

}
else { 
    console.log(`temp: ${temp} warm: T-shirt`)

}
if (temp < 0) {
  console.log("Freezing: hat and gloves");
} else if (temp < 10) {
  console.log("Cold: warm jacket");
} else if (temp < 20) {
  console.log("Cool: light jacket");
} else {
  console.log("Warm: T-shirt");
}