// Utility functions
const Utils = {
  debounce(func, wait) {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  },

  throttle(func, limit) {
    let inThrottle;
    return function (...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  },

  deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  },

  capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  },
};

module.exports = Utils;
