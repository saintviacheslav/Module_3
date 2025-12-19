function oddBall(arr) {
  const numberCollection = new Set();

  for (const item of arr) {
    if (typeof item === "number") {
      numberCollection.add(item);
    }
  }

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === "odd") {
      if (numberCollection.has(i)) {
        return true;
      }
    }
  }

  return false;
}
