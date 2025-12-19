function isolateIt(arr) {
  return arr.map((s) => {
    const mid = Math.floor(s.length / 2);
    return s.slice(0, mid) + "|" + s.slice(mid + (s.length % 2));
  });
}
