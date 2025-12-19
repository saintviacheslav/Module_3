function countDevelopers(list) {
  // your awesome code here :)
  let count = 0;

  for (const dev of list) {
    if (dev.continent === "Europe" && dev.language === "JavaScript") count++;
  }
  
  return count;
}
