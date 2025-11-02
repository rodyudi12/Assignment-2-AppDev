const fs = require("fs");
const { countWords, findLongestWord, countLines } = require('../src/textAnalyzer');

describe('Sample-text Analyzer', () => {
  const sampleText = fs.readFileSync("data/sample-text.txt", "utf8");

  test('counts total number of words', () => {
    expect(countWords(sampleText)).toBe(207);
  });

  test('finds the longest word', () => {
    expect(findLongestWord(sampleText)).toBe('authentication,');
  });

  test('counts number of lines', () => {
    expect(countLines(sampleText)).toBe(1);
  });
});

describe('quotes Analyzer', () => {
  const quotesText = fs.readFileSync("data/quotes.txt", "utf8");

  test('counts total number of words', () => {
    expect(countWords(quotesText)).toBe(108);
  });

  test('finds the longest word', () => {
    expect(findLongestWord(quotesText)).toBe('sophistication.');
  });

  test('counts number of lines', () => {
    expect(countLines(quotesText)).toBe(10);
  });
});
