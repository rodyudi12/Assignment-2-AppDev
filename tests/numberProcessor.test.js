const fs = require("fs");
const { calculateSum, findHighest, findLowest, calculateAverage } = require('../src/numberProcessor');

describe('Number Processor', () => {

  // Read file and convert to array of numbers
  const numbers = fs.readFileSync("data/sample-numbers.txt", "utf8")
                    .split(/\r?\n/)       // split lines
                    .map(Number)          // convert each line to number
                    .filter(n => !isNaN(n)); // remove empty or invalid lines

  test('calculates sum of all numbers', () => {
    expect(calculateSum(numbers)).toBe(2597);
  });

  test('finds the highest number', () => {
    expect(findHighest(numbers)).toBe(96);
  });

  test('finds the lowest number', () => {
    expect(findLowest(numbers)).toBe(73);
  });

  test('calculates the average', () => {
    expect(calculateAverage(numbers)).toBeCloseTo(86.56666666666666); // use toBeCloseTo for decimals
  });

});
