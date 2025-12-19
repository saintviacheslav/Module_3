function findSimilarity(str, word) {
  const lengthDots = word.length;
  let strDots = "";

  for (let i = 0; i < lengthDots - 2; i++) {
    strDots += ".";
  }

  let regStr = word[0] + strDots + word.slice(-1);
  var regTest = new RegExp("\\b" + regStr + "\\b", "g");
  
  return (str.match(regTest) || []).join(" ");
}
