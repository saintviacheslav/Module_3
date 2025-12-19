function cutIt(arr) {
  const finalArr = [];
  let minLength = arr[0].length;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i].length < minLength) {
      minLength = arr[i].length;
    }
  }

  for (let j = 0; j < arr.length; j++) {
    finalArr.push(arr[j].slice(0, minLength));
  }

  return finalArr;
}
