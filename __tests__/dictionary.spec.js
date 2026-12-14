const dictionary = require("../dictionary.js");

describe("dictionary", () => {
  test("should return an empty object for an empty string", () => {
    expect(dictionary("")).toEqual({});
  });
  test("should count 1 for one word", () => {
    expect(dictionary("the")).toEqual({ the: 1 });
  });
  test("should count 2 words that are the same", () => {
    expect(dictionary("the the")).toEqual({ the: 2 });
  });
  test("should count 2 words that are the same and 1 word that's different", () => {
    expect(dictionary("the cat the")).toEqual({ the: 2, cat: 1 });
  });
});
