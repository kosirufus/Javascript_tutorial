// ==========================================
// LESSON 2: OPERATORS & TEMPLATE LITERALS
// ==========================================

// --- PART 1: MATH & SHORTHAND OPERATORS ---
let itemPrice = 2500;
let quantity = 3;

let subtotal = itemPrice * quantity; // Multiplication (*)
let deliveryFee = 1000;
let total = subtotal + deliveryFee; // Addition (+)

console.log("--- PART 1: Math ---");
console.log("Subtotal:", subtotal);
console.log("Total with delivery:", total);

// Shorthand updates
let points = 10;
points += 5; // Same as: points = points + 5 (Now 15)
points -= 3; // Same as: points = points - 3 (Now 12)
points++; // Adds 1 (Now 13)

console.log("Updated Points:", points);

// Remainder / Modulo (%)
console.log("10 divided by 3 remainder:", 10 % 3); // 1
console.log("8 divided by 2 remainder:", 8 % 2); // 0 (Even number!)


// --- PART 2: TEMPLATE LITERALS (MODERN STRINGS) ---
const customerName = "Zainab";
const foodItem = "Shawarma";

// Notice the backticks (` `) instead of quotes (" ")
const receiptMessage = `Hello ${customerName}, your ${quantity}x ${foodItem} comes to ₦${total}.`;

console.log("\n--- PART 2: Template Literals ---");
console.log(receiptMessage);


// --- PART 3: COMPARISON OPERATORS (TRUE / FALSE) ---
const accountBalance = 5000;
const shoePrice = 5000;

console.log("\n--- PART 3: Comparisons ---");
console.log("Can afford shoes?", accountBalance >= shoePrice); // true
console.log("Exact match?", accountBalance === shoePrice); // true
console.log("Number vs String:", 5000 === "5000"); // false (Strict check!)
console.log("Are they different?", 10 !== 5); // true


// ==========================================
// YOUR TURN: PRACTICE EXERCISES
// ==========================================

// EXERCISE 1: Predict the Output (Write your guess in a comment before running!)
// TODO 1: Uncomment the lines below and check if your whiteboard predictions were right.
console.log(15 % 4);
console.log(20 === "20");
console.log(100 <= 100);


// EXERCISE 2: Airtime & Data Purchase Calculator
// TODO 2: Create a 'const' variable 'userName' with your name.
const userName = "jotham";
// TODO 3: Create a 'let' variable 'bankBalance' set to 10000.
let bankBalance = 10000;
// TODO 4: Create a 'const' variable 'dataPlanCost' set to 3500.
const dataPlanCost = 3500;
// TODO 5: Subtract 'dataPlanCost' from 'bankBalance' using the -= shorthand.
bankBalance -= dataPlanCost;
// TODO 6: Using a TEMPLATE LITERAL (` `), log:
// "Success! <userName> bought data for ₦<dataPlanCost>. New balance: ₦<bankBalance>"
console.log(`Success! ${userName} bought data for ₦${dataPlanCost}. New balance: ₦${bankBalance}`);


// EXERCISE 3: Free Delivery Check
// TODO 7: Create a 'const' variable 'cartTotal' set to 18000.
const cartTotal = 18000;
// TODO 8: Create a 'const' variable 'minForFreeDelivery' set to 15000.
const minForFreeDelivery = 15000;
// TODO 9: Create a 'const' variable 'getsFreeDelivery' that checks if 'cartTotal' is greater than or equal to 'minForFreeDelivery'.
const getsFreeDelivery = cartTotal >= minForFreeDelivery;
// TODO 10: Log: "Qualifies for free delivery: <getsFreeDelivery>"
console.log(`Qualifies for free delivery: ${getsFreeDelivery}`);