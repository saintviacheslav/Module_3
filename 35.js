function shuffleIt(arr, ...swaps) {
  for (const [indexA, indexB] of swaps) {
    [arr[indexA], arr[indexB]] = [arr[indexB], arr[indexA]];
  }

  return arr;
}
