/**
 * Task 4.1: Оголосити функцію-декларацію (Function Declaration) `greetUser`
 */
function greetUser(name) {
  if (!name) {
    return "Hello, Guest!";
  }
  return `Hello, ${name}!`;
}

/**
 * Task 4.2: Оголосити функцію-вираз (Function Expression) `multiply`
 */
const multiply = function (a, b) {
  return a * b;
};

/**
 * Task 4.3: Створити стрілочну функцію (Arrow Function) `cube`
 */
const cube = (n) => n ** 3;

/**
 * Task 4.4: Оголосити функцію `formatGreeting`
 */
function formatGreeting(firstName, lastName) {
  const cleanFirst = firstName.trim().toUpperCase();
  const cleanLast = lastName.trim().toUpperCase();
  return `GREETING: ${cleanFirst} ${cleanLast}`;
}

/**
 * Task 4.5: Створити стрілочну функцію `isPositive`
 */
const isPositive = (num) => num > 0;

/**
 * Task 4.6: Оголосити функцію `calculatePrice`
 */
function calculatePrice(price, taxRate = 0.2) {
  return price + price * taxRate;
}

/**
 * Task 4.7: Оголосити функцію-вираз `getSmallerNumber`
 */
const getSmallerNumber = function (a, b) {
  return a < b ? a : b;
};

/**
 * Task 4.8: Оголосити функцію `describeNumber`
 */
function describeNumber(num) {
  if (num > 0) {
    return "Positive";
  }
  if (num < 0) {
    return "Negative";
  }
  return "Zero";
}

/**
 * Task 4.9: Оголосити функцію `calculateAverage`
 */
function calculateAverage(a, b) {
  return (a + b) / 2;
}

/**
 * Task 4.10: Оголосити функцію `isAdult`
 */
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
  isAdult,
};
