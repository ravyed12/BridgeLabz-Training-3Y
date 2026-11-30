// Q4. Employee Inheritance + Runtime Polymorphism

class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  work() {
    console.log(`${this.name} is working in ${this.department}.`);
  }
}

class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department);
    this.teamSize = teamSize;
  }

  // Overrides Employee's work() method
  work() {
    console.log(
      `${this.name} is managing a team of ${this.teamSize} in ${this.department}.`
    );
  }
}

const emp = new Employee("Ravi",  "Development");
const mgr = new Manager("Priya", "Operations", 8);

emp.work();   // Employee behaviour
mgr.work();   // Overridden — runtime polymorphism

// Polymorphism demo via array
const staff = [emp, mgr];
staff.forEach((s) => s.work());   // correct method called at runtime for each
