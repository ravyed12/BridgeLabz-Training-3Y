// Q3 – Bug Tracker: Callback to Promise Migration

// Original callback-based version (legacy)
function fetchBugs(callback) {
  setTimeout(() => callback(["UI glitch", "API timeout", "Login failure"]), 1000);
}

// Simulates a random API failure — ~40% chance
const apiWillFail = Math.random() < 0.4;

// Modernized Promise-based version
function getBugs() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (apiWillFail) {
        reject(new Error("Bug API is unreachable. Server returned 503."));
      } else {
        resolve([
          { id: 1, bug: "UI glitch",     severity: "Low"    },
          { id: 2, bug: "API timeout",   severity: "High"   },
          { id: 3, bug: "Login failure", severity: "Critical"},
        ]);
      }
    }, 1000);
  });
}

// Using .then() and .catch()
getBugs()
  .then((bugs) => {
    console.log("✅ Bugs fetched successfully:\n");
    console.table(bugs);
  })
  .catch((err) => {
    console.error("❌ Failed to fetch bugs:", err.message);
  });
