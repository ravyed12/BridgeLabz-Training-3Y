// Q2. Online Food Ordering (map + Error Handling)

const menu = [
  { name: "Burger", price: 120 },
  { name: "Pizza",  price: 250 },
  { name: "Fries",  price: 80  },
];

function calculateBill(orderItems) {
  const prices = orderItems.map((item) => {
    const found = menu.find((m) => m.name === item);
    if (!found) throw new Error(`Invalid item: "${item}" not found in menu.`);
    return found.price;
  });

  const total = prices.reduce((acc, p) => acc + p, 0);
  return total;
}

// Valid order
try {
  const bill = calculateBill(["Burger", "Pizza"]);
  console.log("Bill for valid order: ₹" + bill);
} catch (err) {
  console.error("Order Error:", err.message);
}

// Invalid order
try {
  const bill = calculateBill(["Fries", "Sandwich"]);
  console.log("Bill: ₹" + bill);
} catch (err) {
  console.error("Order Error:", err.message);
}
