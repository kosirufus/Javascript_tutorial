//=================================================================
// LESSON ONE: JAVASCRIPT VARIABLES
//=================================================================

// --- PART ONE: CREATING VARIABLES (const vs let) ---
//'const' is a locked box (cannot be reassigned or changed)
const studentName = "jotham"; //string
const birthYear = 1990; //number

//'let' is an open box (can be reassigned or changed)
let studentAge = 33;
let studentHeight = 5.9; //float

//to view something to the console, use the console.log() function
console.log("---- PART ONE: CREATING VARIABLES (const vs let) ---");
console.log("Student Name: " + studentName);
console.log("Birth Year: " + birthYear);
console.log("Student Age: " + studentAge);
console.log("Student Height: " + studentHeight);

//-- PART TWO: REASSIGNING VARIABLES (let only) ---
// Notice we do NOT write 'let' again when reassigning a variable. We only use 'let' when we first create the variable.
studentAge = 34;
studentHeight = studentHeight + 0.1; //add 0.1 to the current height

console.log("\n--- PART TWO: UPDATE VARIABLES (let only) ---");
console.log("Student Age: " + studentAge);
console.log("Student Height: " + studentHeight);

//--- PART 3: WHAT HAPPENS WHEN YOU BREAK THE 'const' RULE? ---
//TUTOR DEMO: Uncomment the following line of code to see what happens when you try to reassign a 'const' variable.
// studentName = "Kosi A."; //this will throw an error because 'studentName' is a 'const' variable and cannot be reassigned.

//--- PART 4: BASIC DATA TYPES ---
const greeting = "Hello, Hudson!"; //string (Text - needs to be in quotes)
const birthMonth = 6; //number (Integer - whole number)
const itemPrice = 19.99; //float (Decimal number)
const isStudent = true; //boolean (True or False)

console.log("\n--- PART 4: BASIC DATA TYPES ---");
console.log("Greeting: " + greeting);
console.log("Birth Month: " + birthMonth);
console.log("Item Price: " + itemPrice);
console.log("Is Student: " + isStudent);



// ==================================================================
// YOUR TURN: PRACTICE EXERCISES
// ==================================================================

//EXERCISE 1: Fix the 3 bugs below (Uncomment the lines and fix the errors so that the code runs without errors)
const firstname= "jotham";
let homeTown = "Enugu";
 let highestScore = 100;
  highestScore = 200;

 console.log(highestScore)

 const dropoffLocation = "Airport";
 const tripDistance = 12.5;
 const tripCost = 25.75;
 const isTripCompleted = false;
 const pickupLocation = "Enugu";

// EXERCISE 2: Ride-Hailing Trip
//TODO 1: Create a variable called 'pickupLocation' and assign it a string value of your choice (e.g., "Downtown").
// TODO 2: Create a variable called 'dropoffLocation' and assign it a string value of your choice (e.g., "Airport").
// TODO 3: Create a variable called 'tripDistance' and assign it a number value of your choice (e.g., 12.5).
// TODO 4: Create a variable called 'tripCost' and assign it a number value of your choice (e.g., 25.75).
// TODO 5: Create a variable called 'isTripCompleted' and assign it a boolean value of your choice (true or false).
// TODO 6: Create a changeable variable called 'currentL const pickupLocation = "Downtown";
let currentLocation = "Downtown";


// EXERCISE 3: Update the trip
// TODO 1: Update the 'currentLocation' variable to a new string value of your choice (e.g., "Airport").

currentLocation = "Airport";
console.log("Pickup Location:", pickupLocation);
console.log("Dropoff Location:", dropoffLocation);
console.log("Trip Distance:", tripDistance);
console.log("Trip Cost:", tripCost);
console.log("Trip Completed:", isTripCompleted);
console.log("Current Location:", currentLocation);