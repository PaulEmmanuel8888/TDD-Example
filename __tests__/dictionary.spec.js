import dictionary from "../dictionary.js";

describe("dictionary", () => {
  test("should return an empty object for an empty string", () => {
    expect(dictionary("")).toEqual({});
  });
});
