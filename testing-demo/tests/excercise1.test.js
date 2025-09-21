const { fizzBuzz } = require("../exercise1");

describe("FizzBuzz", () => {
  it("should return Fizz if number is divisible by 3", () => {
    expect(fizzBuzz(3)).toBe("Fizz");
  });

  it("should return Buzz if number is divisible by 5", () => {
    expect(fizzBuzz(5)).toBe("Buzz");
  });

  it("should return FizzBuzz if number is divisible by 3 and 5", () => {
    expect(fizzBuzz(15)).toBe("FizzBuzz");
  });

  it("should return number if number is not divisible by 3 or 5", () => {
    expect(fizzBuzz(7)).toBe(7);
  });

  it("should throw an exception if input is not a number", () => {
    expect(() => {
      fizzBuzz('f');
    }).toThrow();
  });
});
