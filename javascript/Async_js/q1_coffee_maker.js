// Q1 – The Startup Morning: Async Coffee Maker

// Simulates random failure — ~30% chance of failure
const shouldFail = () => Math.random() < 0.3;

function boilWater() {
  return new Promise((resolve, reject) => {
    console.log("Step 1: Boiling water...");
    setTimeout(() => {
      if (shouldFail()) reject(new Error("Boiler broke down!"));
      else resolve("Water boiled ✔");
    }, 1000);
  });
}

function brewCoffee(prevResult) {
  return new Promise((resolve, reject) => {
    console.log(`Step 2: Brewing coffee... (${prevResult})`);
    setTimeout(() => {
      if (shouldFail()) reject(new Error("Coffee grinder jammed!"));
      else resolve("Coffee brewed ✔");
    }, 1500);
  });
}

function pourIntoCup(prevResult) {
  return new Promise((resolve, reject) => {
    console.log(`Step 3: Pouring into cup... (${prevResult})`);
    setTimeout(() => {
      if (shouldFail()) reject(new Error("Cup is missing!"));
      else resolve("Poured into cup ✔");
    }, 1000);
  });
}

// Promise chaining
boilWater()
  .then(brewCoffee)
  .then(pourIntoCup)
  .then((result) => {
    console.log(result);
    console.log("☕ Coffee ready for the team!");
  })
  .catch((err) => {
    console.error("❌ Coffee process failed:", err.message);
  });
