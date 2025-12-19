function countGrade(scores) {
  const result = { S: 0, A: 0, B: 0, C: 0, D: 0, X: 0 };
  result.S = scores.filter((s) => s === 100).length;
  result.A = scores.filter((s) => s >= 90 && s < 100).length;
  result.B = scores.filter((s) => s >= 80 && s < 90).length;
  result.C = scores.filter((s) => s >= 60 && s < 80).length;
  result.D = scores.filter((s) => s >= 0 && s < 60).length;
  result.X = scores.filter((s) => s === -1).length;
  return result;
}
