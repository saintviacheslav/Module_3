function askForMissingDetails(list) {
  // thank you for checking out the Coding Meetup kata :)
  const missing = [];

  for (const dev of list) {

    if (dev.firstName === null) {
      dev.question = "Hi, could you please provide your firstName.";
      missing.push(dev);
    } else if (dev.lastName === null) {
      dev.question = "Hi, could you please provide your lastName.";
      missing.push(dev);
    } else if (dev.country === null) {
      dev.question = "Hi, could you please provide your country.";
      missing.push(dev);
    } else if (dev.continent === null) {
      dev.question = "Hi, could you please provide your continent.";
      missing.push(dev);
    } else if (dev.age === null) {
      dev.question = "Hi, could you please provide your age.";
      missing.push(dev);
    } else if (dev.language === null) {
      dev.question = "Hi, could you please provide your language.";
      missing.push(dev);
    }

  }
  
  return missing;
}
