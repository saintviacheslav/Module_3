function alienLanguage(str) {
  const words = str.split(" ");
  
  const translatedWords = words.map((word) => {
    if (word.length === 0) {
      return "";
    }

    const upperWord = word.toUpperCase();
    const lastLetterLower = upperWord[upperWord.length - 1].toLowerCase();
    const remainingLetters = upperWord.slice(0, upperWord.length - 1);

    return remainingLetters + lastLetterLower;
  });

  return translatedWords.join(" ");
}
