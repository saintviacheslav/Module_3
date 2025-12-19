function persistence(num) {
  let count = 0;
  while (num > 9) {
    num = String(num)
      .split("")
      .reduce((prod, elem) => {
        return prod * elem;
      }, 1);
    count++;
  }
  return count;
}
