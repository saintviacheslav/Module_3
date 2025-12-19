function rndCode() {
  let code = "";

  const upperCaseRange = "ABCDEFGHIJKLM";

  for (let i = 0; i < 2; i++) {
    const randomIndex = Math.floor(upperCaseRange.length * Math.random());
    code += upperCaseRange[randomIndex];
  }

  for (let i = 0; i < 4; i++) {
    const randomNumber = Math.floor(10 * Math.random());
    code += randomNumber.toString();
  }

  const symbolRange = "~!@#$%^&*";

  for (let i = 0; i < 2; i++) {
    const randomIndex = Math.floor(symbolRange.length * Math.random());
    code += symbolRange[randomIndex];
  }

  return code;
}
