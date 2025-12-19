Function.prototype.bind = function (ctx) {
  const original = this;

  const bound = function () {
    return original.apply(bound.context, arguments);
  };

  bound.context = ctx;

  bound.bind = function (newCtx) {
    return original.bind(newCtx);
  };
  
  return bound;
};
