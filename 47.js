function* generator() {
  let i = 1;
  
  while (true) {
    const received = yield i;
    i = received !== undefined ? received : i + 1;
  }
}
