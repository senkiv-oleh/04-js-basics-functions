function greetUser(name) {
  if (!name || name.trim() === "") {
    return "Hello, Guest!";
  }
  return `Hello, ${name}!`;
}

const multiply = function (a, b) {
  return a * b;
};

const cube = (n) => n ** 3;

function formatGreeting(firstName, lastName) {
  const cleanFirst = firstName.trim().toUpperCase();
  const cleanLast = lastName.trim().toUpperCase();
  return `GREETING: ${cleanFirst} ${cleanLast}`;
}

const isPositive = (num) => num > 0;

function calculatePrice(price, taxRate = 0.2) {
  return price + price * taxRate;
}

const getSmallerNumber = function (a, b) {
  return a < b ? a : b;
};

function describeNumber(num) {
  if (num > 0) return "Positive";
  if (num < 0) return "Negative";
  return "Zero";
}

function calculateAverage(a, b) {
  return (a + b) / 2;
}

function isAdult(age) {
  return age >= 18;
}

module.exports = {
  greetUser,
  multiply,
  cube,
  formatGreeting,
  isPositive,
  calculatePrice,
  getSmallerNumber,
  describeNumber,
  calculateAverage,
  isAdult
};
