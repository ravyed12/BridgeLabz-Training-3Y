// Q5. Ride-Sharing Application

class User {
  constructor(name, rating) {
    this.name = name;
    this.rating = rating;
  }
}

class Driver extends User {
  constructor(name, rating, vehicle) {
    super(name, rating);
    this.vehicle = vehicle;
  }
}

class Trip {
  constructor(fromLocation, toLocation, distance) {
    this.fromLocation = fromLocation;
    this.toLocation = toLocation;
    this.distance = distance;
  }

  calculateFare() {
    if (this.distance === undefined || this.distance === null)
      throw new Error("Distance not provided.");
    if (this.distance < 0)
      throw new Error("Distance cannot be negative.");

    const BASE_FARE = 30;
    const PER_KM    = 12;
    return BASE_FARE + this.distance * PER_KM;
  }
}

const driver = new Driver("Amit", 4.8, "Swift Dzire");
console.log(`Driver: ${driver.name} | Vehicle: ${driver.vehicle} | Rating: ${driver.rating}`);

// Valid trip
try {
  const trip1 = new Trip("Station", "Airport", 15);
  console.log(`Fare from ${trip1.fromLocation} to ${trip1.toLocation}: ₹${trip1.calculateFare()}`);
} catch (err) {
  console.error("Trip Error:", err.message);
}

// Negative distance
try {
  const trip2 = new Trip("Mall", "Home", -5);
  console.log(`Fare: ₹${trip2.calculateFare()}`);
} catch (err) {
  console.error("Trip Error:", err.message);
}

// Missing distance
try {
  const trip3 = new Trip("Office", "Station");
  console.log(`Fare: ₹${trip3.calculateFare()}`);
} catch (err) {
  console.error("Trip Error:", err.message);
}
