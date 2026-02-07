// Math utilities
const MathUtils = {
  average(numbers) {
    return numbers.reduce((a, b) => a + b, 0) / numbers.length;
  },

  median(numbers) {
    const sorted = [...numbers].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  },

  mode(numbers) {
    const frequency = {};
    numbers.forEach((n) => {
      frequency[n] = (frequency[n] || 0) + 1;
    });
    return Object.keys(frequency).reduce((a, b) =>
      frequency[a] > frequency[b] ? a : b
    );
  },

  clamp(num, min, max) {
    return Math.max(min, Math.min(max, num));
  },

  random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  factorial(n) {
    return n <= 1 ? 1 : n * MathUtils.factorial(n - 1);
  },

  isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) return false;
    }
    return true;
  },
};

module.exports = MathUtils;
