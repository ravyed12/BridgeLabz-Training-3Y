// Declare variables of different data types
let userName = "Raghav"; // String
let age = 21; // Number
let isStudent = true; // Boolean
let subjects = ["JavaScript", "Python", "Java"]; // Array
let studentDetails = { course: "B.Tech", branch: "CS" }; // Object
let emptyValue = null; // Null
let undefinedValue; // Undefined

// Print a formatted data type report
console.table([
    { Label: "User Name", Value: userName, Type: typeof userName },
    { Label: "Age", Value: age, Type: typeof age },
    { Label: "Student Status", Value: isStudent, Type: typeof isStudent },
    { Label: "Subjects", Value: subjects.join(", "), Type: Array.isArray(subjects) ? "Array" : typeof subjects },
    { Label: "Student Details", Value: JSON.stringify(studentDetails), Type: typeof studentDetails },
    { Label: "Empty Value", Value: emptyValue, Type: "null" },
    { Label: "Undefined Value", Value: undefinedValue, Type: typeof undefinedValue }
]);
