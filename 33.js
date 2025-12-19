Array.prototype.reduce = function (process, initial) {
  let acc = initial;
  let i = 0;

  if (initial === undefined) {
    if (this.length === 0)
      throw new TypeError("Reduce of empty array with no initial value");
    acc = this[0];
    i = 1;
  }

  for (; i < this.length; i++) {
    acc = process(acc, this[i], i, this);
  }
  
  return acc;
};
