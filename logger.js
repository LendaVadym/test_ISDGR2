// Logger utility
class Logger {
  constructor(name) {
    this.name = name;
  }

  log(message, data = '') {
    console.log(`[${new Date().toISOString()}] [${this.name}] ${message}`, data);
  }

  error(message, error) {
    console.error(`[${new Date().toISOString()}] [${this.name}] ERROR: ${message}`, error);
  }

  warn(message, data = '') {
    console.warn(`[${new Date().toISOString()}] [${this.name}] WARN: ${message}`, data);
  }

  info(message, data = '') {
    console.info(`[${new Date().toISOString()}] [${this.name}] INFO: ${message}`, data);
  }

  debug(message, data = '') {
    if (process.env.DEBUG) {
      console.debug(`[${new Date().toISOString()}] [${this.name}] DEBUG: ${message}`, data);
    }
  }
}

module.exports = Logger;
