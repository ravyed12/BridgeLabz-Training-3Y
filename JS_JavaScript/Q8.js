// Declare current salary and annual increment rate
let currentSalary = 30000;
let incrementRate = 10;

// Store salary projection data
let salaryDetails = [];

// Calculate salary for the next five years
for (let year = 1; year <= 5; year++) {
    currentSalary += currentSalary * (incrementRate / 100);
    salaryDetails.push({
        Year: year,
        Salary: Math.round(currentSalary)
    });
}

// Display the projection as a table
console.table(salaryDetails);
