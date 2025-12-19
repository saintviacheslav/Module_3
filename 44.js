Function.prototype.call = function (context) {
  var args = [];
  for (let i = 1; i < arguments.length; i++) {
    args.push(arguments[i]);
  }
  return this.apply(context, args);
};
