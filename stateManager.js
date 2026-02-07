// State management
class StateManager {
  constructor(initialState = {}) {
    this.state = { ...initialState };
    this.listeners = [];
  }

  setState(updates) {
    const prevState = { ...this.state };
    this.state = { ...this.state, ...updates };
    this.notify(prevState, this.state);
  }

  getState() {
    return { ...this.state };
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  notify(prevState, newState) {
    this.listeners.forEach((listener) => {
      listener(newState, prevState);
    });
  }

  reset(initialState) {
    this.state = { ...initialState };
    this.notify({}, this.state);
  }

  dispatch(action) {
    if (typeof action === 'function') {
      action(this.setState.bind(this), this.getState.bind(this));
    } else {
      this.setState(action);
    }
  }
}

module.exports = StateManager;
