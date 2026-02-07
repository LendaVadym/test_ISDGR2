// Event emitter
class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(eventName, callback) {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }
    this.events[eventName].push(callback);
    return this;
  }

  emit(eventName, ...args) {
    if (!this.events[eventName]) return false;
    this.events[eventName].forEach((callback) => {
      callback(...args);
    });
    return true;
  }

  off(eventName, callback) {
    if (!this.events[eventName]) return this;
    this.events[eventName] = this.events[eventName].filter((cb) => cb !== callback);
    return this;
  }

  once(eventName, callback) {
    const wrapper = (...args) => {
      callback(...args);
      this.off(eventName, wrapper);
    };
    return this.on(eventName, wrapper);
  }

  removeAllListeners(eventName) {
    if (eventName) {
      delete this.events[eventName];
    } else {
      this.events = {};
    }
    return this;
  }
}

module.exports = EventEmitter;
