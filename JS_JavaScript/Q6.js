// Store the total purchase amount
let totalAmount = 7500;
let discountPercentage = 0;

// Select the discount tier
if (totalAmount >= 10000) {
    discountPercentage = 25;
} else if (totalAmount >= 5000) {
    discountPercentage = 15;
} else if (totalAmount >= 2000) {
    discountPercentage = 5;
}

// Calculate discount and final price
let discountAmount = totalAmount * discountPercentage / 100;
let finalPrice = Math.round(totalAmount - discountAmount);

// Display results
console.log("Original Total: Rs. " + Math.round(totalAmount));
console.log("Discount: " + discountPercentage + "%");
console.log("Final Price: Rs. " + finalPrice);
