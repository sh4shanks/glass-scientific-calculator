// src/utils/calculator.js

export function calculate(firstNumber, secondNumber, operator) {
  switch (operator) {
    case "+":
      return firstNumber + secondNumber;

    case "-":
      return firstNumber - secondNumber;

    case "×":
      return firstNumber * secondNumber;

    case "÷":
      if (secondNumber === 0) {
        return "Error";
      }
      return firstNumber / secondNumber;

    default:
      return secondNumber;
  }
}

export function percentage(value) {
  return Number(value) / 100;
}

export function toggleSign(value) {
  const number = Number(value);

  if (number === 0) return "0";

  return String(-number);
}

export function backspace(value) {
  if (value === "Error") return "0";

  if (value.length <= 1) return "0";

  if (value.length === 2 && value.startsWith("-")) {
    return "0";
  }

  return value.slice(0, -1);
}

export function addDecimal(value) {
  if (value.includes(".")) {
    return value;
  }

  return value + ".";
}

export function formatResult(result) {
  if (result === "Error") return result;

  if (!isFinite(result)) {
    return "Error";
  }

  // Remove unnecessary decimal places
  if (Number.isInteger(result)) {
    return String(result);
  }

  return parseFloat(result.toFixed(10)).toString();
}