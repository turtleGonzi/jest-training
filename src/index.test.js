import {
  reverseString,
  capitalize,
  calculator,
  caesarCipher,
  analyzeArray,
} from "./index";

test("get first letter to uupercase", () => {
  let string = "text";
  const text = capitalize(string);
  expect(capitalize(string[0])).toEqual(string.slice(0, 1).toUpperCase());
});

test("Capitalize", () => {
  let string = "text";
  const text = capitalize(string);
  expect(text).toEqual(string.replace(string[0], string[0].toUpperCase()));
});

test("is it string", () => {
  let string = "text";
  const text = reverseString(string);
  expect(typeof text === "string").toEqual(true);
});

test("is reverse", () => {
  let string = "text";
  const text = reverseString(string);
  expect(text).toEqual("txet");
});

test("sum", () => {
  expect(calculator.add(2, 4)).toBe(6);
});

test("subtract", () => {
  expect(calculator.subtract(5, 2)).toBe(3);
});

test("divide", () => {
  expect(calculator.divide(10, 2)).toBe(5);
});

test("multiply", () => {
  expect(calculator.mutiply(10, 10)).toBe(100);
});

test("Caesar", () => {
  const letter = caesarCipher("a");
  expect(typeof letter === "string").toEqual(true);
});

test("Caesar give me same letter", () => {
  const letter = caesarCipher("a", 0);
  expect(letter).toBe("a");
});

test("Caesar a to d", () => {
  const letter = caesarCipher("a", 3);
  expect(letter).toBe("d");
});

test("Caesar a to def", () => {
  const letter = caesarCipher("abc", 3);
  expect(letter).toBe("def");
});

test("Caesar a to def", () => {
  const letter = caesarCipher("xyz", 3);
  expect(letter).toBe("abc");
});

test("HeLLo", () => {
  const letter = caesarCipher("HeLLo", 3);
  expect(letter).toBe("KhOOr");
});

test("puncuation", () => {
  const letter = caesarCipher("Hello, World!", 3);
  expect(letter).toBe("Khoor, Zruog!");
});

test("min of array", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});
