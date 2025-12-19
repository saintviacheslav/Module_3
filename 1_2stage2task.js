const ProductsDiscount = new Map();

class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  setDiscount(discount) {
    ProductsDiscount.set(this, discount);
  }

  getDiscount() {
    return ProductsDiscount.get(this) || 0;
  }

  delete() {
    ProductsDiscount.delete(this);
  }
}

const p1 = new Product("Laptop", 1000);
const p2 = new Product("Mouse", 20);
const p3 = new Product("Keyboard", 50);

p1.setDiscount(100); 
p2.setDiscount(5);   
p3.setDiscount(10); 

console.log("ProductsDiscount before deletion:");
console.log(ProductsDiscount);  

console.log("\nDiscounts:");
console.log(`p1 discount: ${p1.getDiscount()}`);  
console.log(`p2 discount: ${p2.getDiscount()}`);  
console.log(`p3 discount: ${p3.getDiscount()}`);  

p2.delete();

console.log("\nProductsDiscount after deleting p2:");
console.log(ProductsDiscount);

console.log("\nDiscounts after deletion:");
console.log(`p1 discount: ${p1.getDiscount()}`);
console.log(`p2 discount: ${p2.getDiscount()}`); 
console.log(`p3 discount: ${p3.getDiscount()}`);