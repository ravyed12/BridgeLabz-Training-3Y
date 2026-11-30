// Q5 – Frontend Rush: Avoiding Callback Hell

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

// ─── PART 1: Callback Hell (original messy version) ─────────────────────────
function design(cb)   { setTimeout(() => { console.log("🎨 Design done");   cb(); }, 1000); }
function build(cb)    { setTimeout(() => { console.log("🔨 Build done");    cb(); }, 1000); }
function test(cb)     { setTimeout(() => { console.log("🧪 Test done");     cb(); }, 1000); }
function deployFn(cb) { setTimeout(() => { console.log("🚀 Deploy done");   cb(); }, 1000); }
function celebrate(cb){ setTimeout(() => { console.log("🎉 Celebrate!");    cb(); }, 1000); }

console.log("=== Callback Hell Version ===");
design(() => {
  build(() => {       // each stage nested inside the previous one
    test(() => {      // pyramid of doom — hard to read, debug, and extend
      deployFn(() => {
        celebrate(() => {
          console.log("Pipeline complete (callback version)\n");
          runAsyncVersion(); // kick off the cleaner version after
        });
      });
    });
  });
});

// ─── PART 2: Async/Await (clean, readable version) ──────────────────────────
async function runAsyncVersion() {
  console.log("=== Async/Await Version ===");

  await delay(1000); console.log("🎨 Design done");
  await delay(1000); console.log("🔨 Build done");
  await delay(1000); console.log("🧪 Test done");
  await delay(1000); console.log("🚀 Deploy done");
  await delay(1000); console.log("🎉 Celebrate!");

  console.log("Pipeline complete (async/await version)");
}

/*
  WHY ASYNC/AWAIT IMPROVES READABILITY:
  1. Code reads top-to-bottom like synchronous code — no nesting pyramids.
  2. Each step is on its own line — easier to add, remove, or reorder stages.
  3. Error handling is a single try/catch block instead of per-callback checks.
  4. Easier to debug — stack traces point to the exact await line that failed.
  5. No "callback hell" — deeply nested callbacks are replaced by flat, linear code.
*/
