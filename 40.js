function pipeline(seed /*, args */) {
  return Array.from(arguments)
    .slice(1)
    .reduce((acc, fn) => fn(acc), seed);
}

function compose() {
  const fns = Array.from(arguments);
  return function (seed) {
    return fns.reduceRight((acc, fn) => fn(acc), seed);
  };
}
