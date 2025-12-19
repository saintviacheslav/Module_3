function add(n) {
  function f(m) {
    return m === undefined ? n : add(n + m);
  }
  f.valueOf = function () {
    return n;
  };
  return f;
}
