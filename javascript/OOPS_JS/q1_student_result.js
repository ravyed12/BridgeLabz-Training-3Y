// Q1. Student Result Processing (reduce + Classes)

class Student {
  constructor(name, marks) {
    this.name = name;
    this.marks = marks;
  }

  calculateAverage() {
    const sum = this.marks.reduce((acc, m) => acc + m, 0);
    return sum / this.marks.length;
  }

  getGrade() {
    const avg = this.calculateAverage();
    if (avg >= 90) return "A";
    if (avg >= 75) return "B";
    if (avg >= 50) return "C";
    return "F";
  }
}

const students = [
  new Student("Raghav", [92, 88, 95, 90]),
  new Student("Aryan",  [70, 65, 72, 68]),
  new Student("Sneha",  [45, 50, 40, 38]),
];

students.forEach((s) => {
  console.log(
    `${s.name} → Avg: ${s.calculateAverage().toFixed(2)}, Grade: ${s.getGrade()}`
  );
});
