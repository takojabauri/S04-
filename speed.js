const speed = 62;

if (speed > 120) {
  console.log("License taken away");
} else if (speed > 90) {
  console.log("Big fine");
} else if (speed > 60) {
  console.log("small fine");
} else {
  console.log("OK, drive safe");
}