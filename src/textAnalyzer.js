// src/textAnalyzer.js
const fs = require("fs");

// Read the file and return content
function readFile(filePath) {
  try {
    const data = fs.readFileSync(filePath, "utf8");
    return data;
  } catch (error) {
    console.error("Error reading file:", error);
    return null;
  }
}

// Word COunt function
function countWords(text) {
  const words = text.trim().split(/\s+/);
  return words.length;
}

// Find the longest word
function findLongestWord(text) {
  const words = text.trim().split(/\s+/);
  let longest = "";
  for (const word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }
  return longest;
}

// Count lines 
function countLines(text) {
  const lines = text.split(/\r?\n/);
  return lines.length;
}

// Example usage
const filePath = "data/quotes.txt";
const text = readFile(filePath);

if (text) {
  console.log("Total words:", countWords(text));
  console.log("Longest word:", findLongestWord(text));
  console.log("Total lines:", countLines(text));
}


const filePath_sample = "data/sample-text.txt";
const text_sample = readFile(filePath_sample);




if (text_sample) {
  console.log("Total words:", countWords(text_sample));
  console.log("Longest word:", findLongestWord(text_sample));
  console.log("Total lines:", countLines(text_sample));
}

// Export functions for testing or reuse
module.exports = { readFile, countWords, findLongestWord, countLines};
