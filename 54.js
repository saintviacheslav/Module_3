function getCount(words) {
  if (typeof words !== "string") {
    return { vowels: 0, consonants: 0 };
  }

  const output = { vowels: 0, consonants: 0 };

  for (let char of words.toLowerCase()) {
    if (/[a-z]/.test(char)) {

      if ("aeiou".includes(char)) {
        output.vowels++;
      } else {
        output.consonants++;
      }

    }
  }

  return output;
}
