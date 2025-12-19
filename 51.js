function countLanguages(list) {
  let output = {};

  for (const dev of list) {
    output[dev.language] = (output[dev.language] || 0) + 1;
  }
  
  return output;
}
