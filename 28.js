function firstToLast(str, c) {
  if (str.indexOf(c) === -1) return -1;
  if (str.indexOf(c) === str.lastIndexOf(c)) return 0;
  return str.lastIndexOf(c) - str.indexOf(c);
}
