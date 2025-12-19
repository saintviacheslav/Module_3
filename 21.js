Plugboard = function (wires) {
  this.wires = (wires || "").toUpperCase();

  if (this.wires.length > 20) throw new Error("Too many wires defined");

  const seen = new Set();

  if (this.wires.length % 2)
    throw new Error("Invalid wire pairings: odd number of letters");

  this.map = {};

  for (let i = 0; i < this.wires.length; i += 2) {
    const [a, b] = [this.wires[i], this.wires[i + 1]];

    if (
      !/^[A-Z]$/.test(a) ||
      !/^[A-Z]$/.test(b) ||
      a === b ||
      seen.has(a) ||
      seen.has(b)
    ) {
      throw new Error("Invalid characters or duplicates in wires");
    }
    
    seen.add(a).add(b);
    this.map[a] = b;
    this.map[b] = a;
  }
  this.process = function (char) {
    if (char.length !== 1) return char;
    const u = char.toUpperCase();
    return /^[A-Z]$/.test(u) ? this.map[u] || u : char;
  };
};
