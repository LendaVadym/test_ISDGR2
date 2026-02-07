// Validation module
const Validators = {
  isEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  },

  isPhoneNumber(phone) {
    const regex = /^\d{10,}$/;
    return regex.test(phone.replace(/\D/g, ''));
  },

  isStrongPassword(password) {
    return (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password)
    );
  },

  isUrl(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  isEmpty(value) {
    return value === null || value === undefined || value === '';
  },

  isCreditCard(cc) {
    return /^\d{13,19}$/.test(cc.replace(/\s/g, ''));
  },
};

module.exports = Validators;
