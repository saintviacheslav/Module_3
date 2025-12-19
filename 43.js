function nouveau(Constructor) {
  const args = Array.prototype.slice.call(arguments, 1);
  const instance = Object.create(Constructor.prototype);
  const result = Constructor.apply(instance, args);
  return (typeof result === "object" && result !== null) ||
    typeof result === "function"
    ? result
    : instance;
}
