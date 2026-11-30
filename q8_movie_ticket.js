// Q8. Movie Ticket Booking System (Inheritance + Prototype Chain)

class MovieTicket {
  constructor(movieName, seatNo, price) {
    this.movieName = movieName;
    this.seatNo    = seatNo;
    this.price     = price;
  }
}

// Prototype method — accessible by MovieTicket and all subclasses
MovieTicket.prototype.printTicket = function () {
  const total = typeof this.getTotalAmount === "function"
    ? this.getTotalAmount()
    : this.price;
  console.log(
    `🎬 Movie: ${this.movieName} | Seat: ${this.seatNo} | Total: ₹${total}`
  );
};

class OnlineTicket extends MovieTicket {
  constructor(movieName, seatNo, price, convenienceFee) {
    super(movieName, seatNo, price);
    this.convenienceFee = convenienceFee;
  }

  getTotalAmount() {
    return this.price + this.convenienceFee;
  }
}

const t1 = new OnlineTicket("Interstellar", "A12", 250, 30);
const t2 = new OnlineTicket("Dune Part 2",  "B5",  300, 30);

// printTicket() is on MovieTicket.prototype
// OnlineTicket inherits it via prototype chain
t1.printTicket();
t2.printTicket();

// Verifying prototype chain
console.log("\nPrototype Chain Check:");
console.log("t1 instanceof OnlineTicket:", t1 instanceof OnlineTicket);   // true
console.log("t1 instanceof MovieTicket:", t1 instanceof MovieTicket);     // true
console.log("printTicket in MovieTicket.prototype:", "printTicket" in MovieTicket.prototype); // true
