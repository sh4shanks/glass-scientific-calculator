// ===============================
// BASIC FUNCTIONS
// ===============================

export function square(x) {
  return x * x;
}

export function cube(x) {
  return x * x * x;
}

export function squareRoot(x) {
  return x < 0 ? "Error" : Math.sqrt(x);
}

export function reciprocal(x) {
  return x === 0 ? "Error" : 1 / x;
}

export function percent(x) {
  return x / 100;
}

// ===============================
// CONSTANTS
// ===============================

export function pi() {
  return Math.PI;
}

export function euler() {
  return Math.E;
}

// ===============================
// ANGLE CONVERSION
// ===============================

function toRadians(angle, isDegree) {
  return isDegree
    ? angle * Math.PI / 180
    : angle;
}

function toDegrees(angle, isDegree) {
  return isDegree
    ? angle * 180 / Math.PI
    : angle;
}

// ===============================
// TRIGONOMETRY
// ===============================

export function sin(x, isDegree = true) {
  return Math.sin(toRadians(x, isDegree));
}

export function cos(x, isDegree = true) {
  return Math.cos(toRadians(x, isDegree));
}

export function tan(x, isDegree = true) {
  return Math.tan(toRadians(x, isDegree));
}

export function sec(x, isDegree = true) {
  return 1 / Math.cos(toRadians(x, isDegree));
}

export function cosec(x, isDegree = true) {
  return 1 / Math.sin(toRadians(x, isDegree));
}

export function cot(x, isDegree = true) {
  return 1 / Math.tan(toRadians(x, isDegree));
}

// ===============================
// INVERSE TRIGONOMETRY
// ===============================

export function asin(x, isDegree = true) {
  return toDegrees(Math.asin(x), isDegree);
}

export function acos(x, isDegree = true) {
  return toDegrees(Math.acos(x), isDegree);
}

export function atan(x, isDegree = true) {
  return toDegrees(Math.atan(x), isDegree);
}

// ===============================
// LOGARITHMS
// ===============================

export function log10(x) {
  return x <= 0 ? "Error" : Math.log10(x);
}

export function ln(x) {
  return x <= 0 ? "Error" : Math.log(x);
}

// ===============================
// EXPONENTIAL
// ===============================

export function power10(x) {
  return Math.pow(10, x);
}

export function exp(x) {
  return Math.exp(x);
}

// ===============================
// FACTORIAL
// ===============================

export function factorial(x) {

  if (x < 0) return "Error";

  if (!Number.isInteger(x)) return "Error";

  let result = 1;

  for (let i = 2; i <= x; i++) {
    result *= i;
  }

  return result;
}

// ===============================
// ABSOLUTE VALUE
// ===============================

export function absolute(x) {
  return Math.abs(x);
}

// ===============================
// RANDOM
// ===============================

export function randomNumber() {
  return Math.random();
}