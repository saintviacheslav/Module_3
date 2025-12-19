function findAllJavascriptFiles(folder, callback) {
  let results = [];
  let pending = 0;

  folder.size((size) => {
    pending = size;
    if (pending === 0) {
      callback(results);
      return;
    }

    for (let i = 0; i < size; i++) {
      folder.read(i, (item) => {
        if (typeof item === "string") {

          if (item.endsWith(".js")) {
            results.push(item);
          }
          
          pending--;
          checkDone();
        } else {
          findAllJavascriptFiles(item, (subResults) => {
            results = results.concat(subResults);
            pending--;
            checkDone();
          });
        }
      });
    }
  });

  function checkDone() {
    if (pending === 0) {
      callback(results);
    }
  }
}
