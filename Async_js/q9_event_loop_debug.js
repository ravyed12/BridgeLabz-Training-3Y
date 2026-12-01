// Q9 – Debugging the Event Loop

/*
  PREDICTED OUTPUT ORDER (before running):
  1. "Script start"       — synchronous, top of call stack
  2. "Script end"         — synchronous, still on call stack
  3. "Promise callback"   — microtask, runs after call stack clears
  4. "Timeout callback"   — macrotask, runs after all microtasks are done
*/

console.log("Script start");

setTimeout(() => console.log("Timeout callback"), 0);     // macrotask queue

Promise.resolve().then(() => console.log("Promise callback")); // microtask queue

console.log("Script end");

/*
  ACTUAL OUTPUT:
  Script start
  Script end
  Promise callback
  Timeout callback

  EXPLANATION — Why Promises run before setTimeout:

  JavaScript uses an event loop with two separate queues:

  1. Microtask Queue — holds: Promise.then(), queueMicrotask(), MutationObserver
  2. Macrotask Queue — holds: setTimeout(), setInterval(), I/O, UI events

  Execution order:
  ┌─────────────────────────────────────────────────────────────┐
  │ 1. Run all synchronous code (call stack)                    │
  │ 2. Drain the ENTIRE microtask queue (all .then() callbacks) │
  │ 3. Pick ONE macrotask (setTimeout callback)                 │
  │ 4. Drain microtasks again                                   │
  │ 5. Repeat                                                   │
  └─────────────────────────────────────────────────────────────┘

  setTimeout(..., 0) means "queue this as a macrotask, not before 0ms" —
  it does NOT mean "run immediately". Since the microtask queue is drained
  first, Promise.then() always wins over setTimeout even at 0ms delay.
*/
