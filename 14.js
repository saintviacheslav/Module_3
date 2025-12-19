var countSheep = function (num) {
  let finalString = "";
  let count = 1;
  while (count <= num) {
    finalString += `${count} sheep...`;
    count++;
  }
  return finalString;
};
