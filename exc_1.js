//Create an empty array and populate it with numbers from 1 to 20 using a while loop.
//You must:
//● Declare an empty array.
//● Use a while loop to generate the numbers.
//● Use array.push() to insert each number into the array.
//⚠️ Requirements
//● Do not hardcode the numbers.
//● Do not use a for loop.
//● The array must be generated dynamically.
//------------------------------------------------------------------
// Declare an empty array to hold the numbers later
// Initialize a counter variable
// Use a while loop to generate numbers from 1 to 20
// Push each number into the array

let numbersArray = [];
let counter = 1;
while (counter <= 20) {
  numbersArray.push(counter);
  counter++;
}
// Log the resulting array to the console
console.log(numbersArray);
