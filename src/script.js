// 4.1 - Функція-декларація
function greetUser(name) {
  if (!name) {
    name = "Guest";
  }
  return `Hello, ${name}!`;
}

// 4.2 - Функція-вираз
const multiply = function(a, b) {
  return a * b;
};

// 4.3 - Стрілочна функція
// ** 3 означає піднесення до куба
const cube = n => n ** 3;

// 4.4 - Форматування привітання
function formatGreeting(firstName, lastName) {
  // trim видаляє зайві пробіли по краях
  // toUpperCase переводить літери у верхній регістр
  firstName = firstName.trim().toUpperCase();
  lastName = lastName.trim().toUpperCase();
  return `GREETING: ${firstName} ${lastName}`;
}

// 4.5 - Перевірка додатного числа
const isPositive = num => num > 0;

// 4.6 - Розрахунок ціни з податком
// За замовчуванням податок становить 20%
function calculatePrice(price, taxRate = 0.2) {
  return price + price * taxRate;
}

// 4.7 - Пошук меншого числа
const getSmallerNumber = function(a, b) {
  if (a < b) {
    return a;
  }
  return b;
};

// 4.8 - Визначення знака числа
function describeNumber(num) {
  if (num > 0) {
    return "Positive";
  } else if (num < 0) {
    return "Negative";
  } else {
    return "Zero";
  }
}

// 4.9 - Середнє арифметичне
function calculateAverage(a, b) {
  return (a + b) / 2;
}

// 4.10 - Перевірка повноліття
function isAdult(age) {
  return age >= 18;
}

// Експорт функцій для автоматичних тестів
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
