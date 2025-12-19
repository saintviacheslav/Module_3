function sortIt(arr) {
  const freq = {};

  arr.forEach((num) => (freq[num] = (freq[num] || 0) + 1));
  
  const copy = [...arr];

  copy.sort((a, b) => {
    const fa = freq[a],
      fb = freq[b];
    if (fa !== fb) return fa - fb;
    return b - a;
  });

  return copy;
}
