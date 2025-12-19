function sayJoke(apiUrl, jokeId) {
  return fetch(apiUrl)
    .then((response) => response.json())
    .then((data) => {
      if (!data || !Array.isArray(data.jokes)) {
        throw new Error(`No jokes at url: ${apiUrl}`);
      }
      
      const joke = data.jokes.find((j) => j.id === jokeId);

      if (!joke) {
        throw new Error(`No jokes found id: ${jokeId}`);
      }

      return {
        saySetup() {
          return joke.setup;
        },
        sayPunchLine() {
          return joke.punchLine;
        },
      };
    });
}
