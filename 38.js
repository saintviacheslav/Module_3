Function.prototype.pipe = function (nextFn) {
  return (x) => nextFn(this(x));
};
