Object.defineProperty(Function.prototype, "wrap", {
  value: function wrap(wrapper) {
    const original = this;
    return function (...args) {
      return wrapper(original, ...args);
    };
  },
});
