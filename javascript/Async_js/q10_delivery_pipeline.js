// Q10 – The Final Delivery: Async Pipeline Debugger

// Returns a random delay between 1–2 seconds
const randomDelay = () => Math.floor(Math.random() * 1000) + 1000;

// Generic step factory — each step can randomly fail (~30% chance)
function createStep(stepName) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 30% chance of failure at any step
      if (Math.random() < 0.3) {
        reject(new Error(`${stepName} step failed!`));
      } else {
        resolve(stepName);
      }
    }, randomDelay());
  });
}

// Pipeline step definitions
function takeOrder()  { return createStep("Order taken");      }
function prepare()    { return createStep("Food prepared");    }
function pack()       { return createStep("Package ready");    }
function dispatch()   { return createStep("Out for delivery"); }
function deliver()    { return createStep("Delivered");        }

/*
  ASYNC PIPELINE EXPLANATION:
  - Each step returns a Promise (async operation with a random delay).
  - `await` pauses execution until that Promise resolves or rejects.
  - If a step resolves → log and move to the next step.
  - If a step rejects → the error propagates to the catch block immediately,
    skipping all remaining steps.
  - The event loop handles each awaited delay without blocking other code.
*/
async function runPipeline() {
  console.log("🚦 Start Pipeline\n");

  try {
    // Each await suspends runPipeline() and returns control to the event loop.
    // The function resumes only after the Promise settles.

    const step1 = await takeOrder();
    console.log(`✅ Step 1: ${step1}`);

    const step2 = await prepare();
    console.log(`✅ Step 2: ${step2}`);

    const step3 = await pack();
    console.log(`✅ Step 3: ${step3}`);

    const step4 = await dispatch();
    console.log(`✅ Step 4: ${step4}`);

    await deliver();
    console.log("\n🎉 Delivery completed!");

  } catch (err) {
    // Any failed step lands here — subsequent steps are skipped automatically
    console.error(`\n❌ Pipeline failed! Reason: ${err.message}`);
  }
}

runPipeline();
