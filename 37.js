function threeInOne(arr) {
  const finalArr = arr.slice();
  let i = 3 * (arr.length / 3 - 1);

  for (; i >= 0; i -= 3) {
    finalArr.splice(i, 3, arr[i] + arr[i + 1] + arr[i + 2]);
  }

  return finalArr;
}
