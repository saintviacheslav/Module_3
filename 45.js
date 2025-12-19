name = "The Window";

let alpha = {
  name: "My Alpha",
  getNameFunc: function () {
    return () => this.name;
  },
};
