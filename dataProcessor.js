// Data processor
class DataProcessor {
  constructor() {
    this.data = [];
  }

  load(items) {
    this.data = [...items];
    return this;
  }

  filter(predicate) {
    this.data = this.data.filter(predicate);
    return this;
  }

  map(transform) {
    this.data = this.data.map(transform);
    return this;
  }

  sort(compareFn) {
    this.data.sort(compareFn);
    return this;
  }

  reverse() {
    this.data.reverse();
    return this;
  }

  limit(count) {
    this.data = this.data.slice(0, count);
    return this;
  }

  group(keyFn) {
    return this.data.reduce((acc, item) => {
      const key = keyFn(item);
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    }, {});
  }

  execute() {
    return this.data;
  }
}

module.exports = DataProcessor;
