Object.deepFreeze = function (object) {
  Object.freeze(object);
  Object.keys(object).forEach((key) => {
    const val = object[key];

    if (typeof val === "object" && val !== null) {
      Object.deepFreeze(val);
    }
    
  });
};
