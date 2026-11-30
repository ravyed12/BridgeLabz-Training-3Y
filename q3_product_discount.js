// Q3. Product Discount System (Constructor Function + Prototype)

function Product(name, price) {
  this.name = name;
  this.price = price;
}

// Prototype method — shared across all Product instances (abstraction)
Product.prototype.applyDiscount = function (percent) {
  const discounted = this.price - (this.price * percent) / 100;
  return discounted.toFixed(2);
};

const p1 = new Product("Laptop",  60000);
const p2 = new Product("Phone",   20000);
const p3 = new Product("Earbuds",  3000);

console.log(`${p1.name}: ₹${p1.applyDiscount(10)}`);  // 10% off
console.log(`${p2.name}: ₹${p2.applyDiscount(15)}`);  // 15% off
console.log(`${p3.name}: ₹${p3.applyDiscount(20)}`);  // 20% off

// Abstraction benefit: same applyDiscount() works for any Product
// without knowing internal price logic — caller just passes percent.
