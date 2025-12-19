function countAnimals(animals, count) {
  return count.map((animal) => {
    const regex = new RegExp(animal + "(?=,|$)", "g");
    return (animals.match(regex) || []).length;
  });
}
