// src/numberProcessor.js
const fs = require("fs");

// --- Functions ---
function calculateSum(numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}

function findHighest(numbers) {
  return Math.max(...numbers);
}

function findLowest(numbers) {
  return Math.min(...numbers);
}

function calculateAverage(numbers) {
  return calculateSum(numbers) / numbers.length;
}

// --- Only read file and run console.log when executed directly ---
if (require.main === module) {
  const data = fs.readFileSync("data/sample-numbers.txt", "utf8");
  const numbers = data.split(/\r?\n/).map(Number).filter(n => !isNaN(n));

  console.log("Sum:", calculateSum(numbers));
  console.log("Highest:", findHighest(numbers));
  console.log("Lowest:", findLowest(numbers));
  console.log("Average:", calculateAverage(numbers));
}

// --- Export functions for tests ---
module.exports = { calculateSum, findHighest, findLowest, calculateAverage };
