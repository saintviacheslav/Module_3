function isAgeDiverse(list) {
  // thank you for checking out the Coding Meetup kata :)
  let ageGroup = {
    10: 0,
    20: 0,
    30: 0,
    40: 0,
    50: 0,
    60: 0,
    70: 0,
    80: 0,
    90: 0,
    100: 0,
  };

  for (const dev of list) {
    const age = dev.age;

    if (age < 10) continue;
    
    let group = age < 100 ? Math.floor(age / 10) * 10 : 100;
    ageGroup[group]++;
  }

  return Object.values(ageGroup).every((count) => count > 0);
}
