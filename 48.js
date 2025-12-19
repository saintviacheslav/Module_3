function* generator(a) {
  let b = 1;
  
  while (true) {
    let res = a * b;
    yield `${a} x ${b} = ${res}`;
    b++;
  }
}
