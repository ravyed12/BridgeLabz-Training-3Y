// Q7. Banking Application (Private Fields + Error Handling)

class BankAccount {
  #balance;   // private field — not accessible outside the class

  constructor(initialBalance = 0) {
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error("Deposit amount must be positive.");
    this.#balance += amount;
    console.log(`Deposited ₹${amount}. New balance: ₹${this.#balance}`);
  }

  withdraw(amount) {
    if (amount <= 0) throw new Error("Withdrawal amount must be positive.");
    if (amount > this.#balance)
      throw new Error(`Insufficient balance. Available: ₹${this.#balance}`);
    this.#balance -= amount;
    console.log(`Withdrawn ₹${amount}. Remaining balance: ₹${this.#balance}`);
  }

  getBalance() {
    return this.#balance;
  }
}

const acc = new BankAccount(5000);
console.log("Initial Balance: ₹", acc.getBalance());

// Valid deposit
try {
  acc.deposit(2000);
} catch (err) {
  console.error("Deposit Error:", err.message);
}

// Valid withdrawal
try {
  acc.withdraw(3000);
} catch (err) {
  console.error("Withdrawal Error:", err.message);
}

// Invalid withdrawal (insufficient balance)
try {
  acc.withdraw(10000);
} catch (err) {
  console.error("Withdrawal Error:", err.message);
}

console.log("Final Balance: ₹", acc.getBalance());
