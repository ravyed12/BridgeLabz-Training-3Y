// Store marks for five subjects (each out of 100)
let marks = [85, 90, 78, 88, 92];

// Calculate total marks
let totalMarks = 0;
for (let mark of marks) {
    totalMarks += mark;
}

// Calculate average and percentage
let average = totalMarks / marks.length;
let percentage = (totalMarks / 500) * 100;

// Check whether any subject has marks below 35
let failedSubject = marks.some(mark => mark < 35);

// Determine promotion status
if (failedSubject || percentage < 50) {
    console.log("Detained");
} else if (percentage >= 85) {
    console.log("Promoted with Distinction");
} else {
    console.log("Promoted");
}

// Display performance details
console.log("Average Marks:", average.toFixed(2));
console.log("Percentage:", percentage.toFixed(2) + "%");
