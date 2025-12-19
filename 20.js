function splitTheBill(x) {
  const total = Object.values(x).reduce((a, b) => a + b, 0);
  const numPeople = Object.keys(x).length;
  const averageBill = total / numPeople;

  return Object.fromEntries(
    Object.entries(x).map(([name, spent]) => [
      name,
      parseFloat((spent - averageBill).toFixed(2)),
    ])
  );
}
