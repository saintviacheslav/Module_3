let person = {
  name: "John",
  age: 30,
  job: "Developer"
};

console.log("Original descriptors:");
console.log("Name:", Object.getOwnPropertyDescriptor(person, 'name'));
console.log("Age:", Object.getOwnPropertyDescriptor(person, 'age'));
console.log("Job:", Object.getOwnPropertyDescriptor(person, 'job'));

Object.defineProperty(person, 'name', {
  writable: false,
  enumerable: false,
  configurable: false
});

Object.defineProperty(person, 'age', {
  writable: false,
  enumerable: false,
  configurable: false
});

Object.defineProperty(person, 'job', {
  writable: false,
  enumerable: false,
  configurable: false
});

console.log("\nModified descriptors:");
console.log("Name:", Object.getOwnPropertyDescriptor(person, 'name'));
console.log("Age:", Object.getOwnPropertyDescriptor(person, 'age'));
console.log("Job:", Object.getOwnPropertyDescriptor(person, 'job'));

console.log("\nAttempt to modify:");
person.name = "Jane";
console.log("After name = 'Jane':", person.name);

person.age = 31;
console.log("After age = 31:", person.age);

person.job = "Manager";
console.log("After job = 'Manager':", person.job);

console.log("\nEnumeration with Object.keys():", Object.keys(person));

console.log("\nAttempt to delete:");
delete person.age;
console.log("After delete person.age:", 'age' in person);

console.log("person.age:", person.age); 