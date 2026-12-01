// Q8 – Order Processing Flow: Async Retry Mechanism

// Fails 50% of the time
function submitOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.5) reject(new Error("Order submission failed (server error)."));
      else resolve("Order submitted successfully!");
    }, 800);
  });
}

// Retries up to maxAttempts times before giving up
async function processOrder(maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const result = await submitOrder();
      console.log(`Attempt ${attempt}: ✅ Success — ${result}`);
      return; // exit on first success
    } catch (err) {
      console.log(`Attempt ${attempt}: ❌ Failed — ${err.message}`);
      if (attempt === maxAttempts) {
        throw new Error("Order could not be processed after maximum retries.");
      }
    }
  }
}

// Entry point with final error handling
(async () => {
  try {
    await processOrder(3);
  } catch (err) {
    console.error("\n🚫 Final Error:", err.message);
  }
})();
