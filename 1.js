function sumMul(n, m) {
  if (n >= m) return "INVALID";
  let result = 0;
  let i = 1;
  while (n * i < m) {
    result += n * i;
    i++;
  }
  return result;
}
