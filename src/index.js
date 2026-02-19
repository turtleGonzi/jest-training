const capitalize = function (str) {
  return str.replace(str[0], str[0].toUpperCase());
};

const reverseString = function (str) {
  return str.split("").reverse().join("");
};

const calculator = {
  add: function (a, b) {
    return [a, b].reduce((num, acc) => acc + num, 0);
  },
  subtract: function (a, b) {
    return [a, b].reduce((acc, num) => acc - num);
  },
  divide: function (num, div) {
    return num / div;
  },
  mutiply: function (a, b) {
    return a * b;
  },
};

const caesarCipher = function (str, num) {
  const arr = str.split("");
  const result = [];
  for (const letter of arr) {
    let number = letter.charCodeAt(0);
    if (number <= 90 && number >= 65) {
      number += num;
      if (number > 90) {
        number -= 26;
      }
    } else if (number >= 97 && number <= 122) {
      number += num;
      if (number > 122) {
        number -= 26;
      }
    }
    result.push(String.fromCharCode(number));
  }
  return result.join("");
};

const analyzeArray = function (arr) {
  return {
    average: arr.reduce((sum, num) => sum + num, 0) / arr.length,
    min: Math.min(...arr),
    max: Math.max(...arr),
    length: arr.length,
  };
};

export { capitalize, reverseString, calculator, caesarCipher, analyzeArray };
