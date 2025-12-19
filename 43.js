function tailAndHead(arr) {
  const getTail = (n) => n % 10;
  const getHead = (n) => parseInt(String(n)[0]);

  const sums = arr.slice(0, -1).reduce((acc, curr, i) => {
    acc.push(getTail(curr) + getHead(arr[i + 1]));
    return acc;
  }, []);
  
  return sums.reduce((prod, s) => prod * s, 1);
}
