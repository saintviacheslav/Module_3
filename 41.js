function mirrorImage(arr) {
  let result = [-1, -1];

  arr.some((num, i) => {
    if (i >= arr.length - 1) return false;
    const a = num.toString();
    const b = arr[i + 1].toString().split("").reverse().join("");

    if (a === b) {
      result = [num, arr[i + 1]];
      return true;
    }
    
    return false;
  });

  return result;
}
