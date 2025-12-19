function howManySmaller(arr, n) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    const rounded = Number(arr[i].toFixed(2));
    if (rounded < n) {
      count++;
    }
  }
  return count;
}
