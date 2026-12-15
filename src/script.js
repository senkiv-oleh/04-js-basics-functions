/**
 * Task 4.1: Function declaration that greets a user.
 * If name is missing or blank, use "Guest".
 * @param {string} [name]
 * @returns {string}
 */
function greetUser(name) {
  const cleanName = typeof name === 'string' ? name.trim() : '';
  return `Hello, ${cleanName || 'Guest'}!`;
}

/**
 * Task 4.2: Function expression that multiplies two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
const multiply = function (a, b) {
  return a * b;
};

/**
 * Task 4.3: Arrow function with an implicit return that cubes a number.
 * @param {number} n
 * @returns {number}
 */
const cube = (n) => n ** 3;

/**
 * Task 4.4: Trim names, convert them to uppercase, and format a greeting.
 * @param {string} firstName
 * @param {string} lastName
 * @returns {string}
 */
function formatGreeting(firstName, lastName) {
  const first = firstName.trim().toUpperCase();
  const last = lastName.trim().toUpperCase();
  return `GREETING: ${first} ${last}`;
}

/**
 * Task 4.5: Arrow function that checks whether a number is greater than zero.
 * @param {number} num
 * @returns {boolean}
 */
const isPositive = (num) => num > 0;

/**
 * Task 4.6: Calculate a price with a default tax rate of 20%.
 * @param {number} price
 * @param {number} [taxRate=0.2]
 * @returns {number}
 */
function calculatePrice(price, taxRate = 0.2) {
  return price + price * taxRate;
}

/**
 * Task 4.7: Function expression that returns the smaller of two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
const getSmallerNumber = function (a, b) {
  return Math.min(a, b);
};

/**
 * Task 4.8: Describe a number as Positive, Negative, or Zero.
 * @param {number} num
 * @returns {string}
 */
function describeNumber(num) {
  if (num > 0) {
    return 'Positive';
  }

  if (num < 0) {
    return 'Negative';
  }

  return 'Zero';
}

/**
 * Task 4.9: Calculate the arithmetic mean of two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function calculateAverage(a, b) {
  return (a + b) / 2;
}

/**
 * Task 4.10: Check whether a person is at least 18 years old.
 * @param {number} age
 * @returns {boolean}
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
  isAdult
};
