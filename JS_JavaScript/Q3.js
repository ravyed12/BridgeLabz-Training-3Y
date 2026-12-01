// Store monthly expenses for five categories
let expenses = [5000, 1500, 8000, 1200, 2000];

// Calculate the total expenses
let totalExpense = 0;
for (let expense of expenses) {
    totalExpense += expense;
}

// Calculate average, tax, and final amount
let averageExpense = totalExpense / expenses.length;
let tax = totalExpense * 0.10;
let finalAmount = totalExpense + tax;

// Display results
console.log("Total Expenses: Rs. " + totalExpense.toFixed(2));
console.log("Average Expenses: Rs. " + averageExpense.toFixed(2));
console.log("Tax (10%): Rs. " + tax.toFixed(2));
console.log("Final Amount: Rs. " + finalAmount.toFixed(2));
