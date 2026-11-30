// Q6. E-Commerce Inventory System (Array Methods)

const products = [
  { id: 1, name: "Keyboard", category: "Electronics", price: 1500,  stock: 3  },
  { id: 2, name: "Chair",    category: "Furniture",   price: 8000,  stock: 10 },
  { id: 3, name: "Monitor",  category: "Electronics", price: 15000, stock: 2  },
  { id: 4, name: "Desk",     category: "Furniture",   price: 12000, stock: 5  },
  { id: 5, name: "Headset",  category: "Electronics", price: 2500,  stock: 1  },
];

// 1. Low stock (stock <= 3)
const getLowStockProducts = () =>
  products.filter((p) => p.stock <= 3);

// 2. Sort by price ascending
const sortProductsByPrice = () =>
  [...products].sort((a, b) => a.price - b.price);

// 3. Total inventory value = sum of (price * stock) for each product
const calculateTotalInventoryValue = () =>
  products.reduce((acc, p) => acc + p.price * p.stock, 0);

// 4. Group product names by category
const groupByCategory = () =>
  products.reduce((groups, p) => {
    (groups[p.category] = groups[p.category] || []).push(p.name);
    return groups;
  }, {});

console.log("Low Stock Products:", getLowStockProducts().map((p) => p.name));
console.log("Sorted by Price:",    sortProductsByPrice().map((p) => `${p.name} (₹${p.price})`));
console.log("Total Inventory Value: ₹", calculateTotalInventoryValue());
console.log("Grouped by Category:", groupByCategory());
