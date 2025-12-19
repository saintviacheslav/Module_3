function topSecret(file) {
  let result = "";
  for (let i = 0; i < file.length; i++) {
    let ch = file.charAt(i);
    let code = ch.charCodeAt(0);

    if (ch >= "A" && ch <= "Z") {
      code = ((code - 65 - 3 + 26) % 26) + 65;
    } else if (ch >= "a" && ch <= "z") {
      code = ((code - 97 - 3 + 26) % 26) + 97;
    }

    result += String.fromCharCode(code);
  }
  return result;
}
//question1: The top secret file number is...
answer1 = "3025";
//question2: Super agent's name is...
answer2 = "PBRD";
//question3: He stole the treasure is...
answer3 = "Marie's husband";
