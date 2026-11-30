// Q2 – Task Scheduler: Micro vs Macro Challenge

console.log("Start"); // 1 — synchronous, runs immediately

// Macrotask: added to the macrotask queue, runs AFTER all microtasks are done
setTimeout(() => {
  console.log("setTimeout callback"); // 4 — macrotask, runs last
}, 0);

// Microtask: added to the microtask queue, runs before any macrotask
Promise.resolve().then(() => {
  console.log("Promise.then callback"); // 3 — microtask, runs before setTimeout
});

console.log("Synchronous log"); // 2 — synchronous, runs immediately after "Start"

console.log("End"); // also synchronous — runs before any async callbacks

/*
  PREDICTED & ACTUAL OUTPUT ORDER:
  1. "Start"                  → synchronous
  2. "Synchronous log"        → synchronous
  3. "End"                    → synchronous
  4. "Promise.then callback"  → microtask (runs after call stack clears)
  5. "setTimeout callback"    → macrotask (runs after all microtasks)

  WHY MICROTASKS RUN BEFORE MACROTASKS:
  After each macrotask (including the initial script execution), the JS engine
  drains the entire microtask queue before picking the next macrotask from the queue.
  Promise.then() callbacks are microtasks, so they always run before setTimeout callbacks,
  even when setTimeout has a 0ms delay — because 0ms only means "not before 0ms",
  not "immediately".
*/
