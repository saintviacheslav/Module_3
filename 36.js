function infiniteLoop(arr, d, n) {
  for (let times = 0; times < n; times++) {
    if (d === "left") {
      let popped = [arr[0].shift(), arr[1].shift(), arr[2].shift()];
      arr[2].push(popped[0]);
      arr[0].push(popped[1]);
      arr[1].push(popped[2]);
    } else if (d === "right") {
      let popped = [arr[0].pop(), arr[1].pop(), arr[2].pop()];
      arr[1].unshift(popped[0]);
      arr[2].unshift(popped[1]);
      arr[0].unshift(popped[2]);
    }
  }
  return arr;
}
