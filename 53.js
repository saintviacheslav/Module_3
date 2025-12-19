Object.defineProperty(Person.prototype, "name", {
  get: function () {
    return this.getName();
  },
  set: function (fullName) {
    const parts = fullName.trim().split(/\s+/);
    this.lastName = parts.pop();
    this.firstName = parts.join(" ");
  },
});
