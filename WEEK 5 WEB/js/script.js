// ===============================
// PART 1: Variables and Conditionals
// ===============================

let userName = "Abimbola";
let isStudent = true;
let age = 24;

// Conditional Example
if (isStudent && age < 30) {
  console.log(userName + " is a young student.");
} else {
  console.log(userName + " is not a young student.");
}

// ===============================
// PART 2: Functions
// ===============================

// Function 1: Greet user
function greetUser(name) {
  return "Hello, " + name + "! Welcome to the project.";
}

// Function 2: Check if a number is even or odd
function checkEvenOdd(number) {
  if (number % 2 === 0) {
    return number + " is Even";
  } else {
    return number + " is Odd";
  }
}

// ===============================
// PART 3: Loops
// ===============================

// Example 1: For loop
for (let i = 1; i <= 5; i++) {
  console.log("For loop iteration: " + i);
}

// Example 2: While loop
let count = 1;
while (count <= 3) {
  console.log("While loop count: " + count);
  count++;
}

// ===============================
// PART 4: DOM Interactions
// ===============================

// Interaction 1: Change text when button is clicked
document.getElementById("greetBtn").addEventListener("click", function() {
  document.getElementById("greeting").textContent = greetUser(userName);
});

// Interaction 2: Check number input and display result
document.getElementById("checkBtn").addEventListener("click", function() {
  let number = document.getElementById("userNumber").value;
  let message = checkEvenOdd(Number(number));
  document.getElementById("result").textContent = message;
});

// Interaction 3: Dynamically add list items using loop
let fruits = ["Apple", "Banana", "Orange", "Mango"];
let listOutput = document.getElementById("listOutput");

for (let i = 0; i < fruits.length; i++) {
  let li = document.createElement("li");
  li.textContent = fruits[i];
  listOutput.appendChild(li);
}
