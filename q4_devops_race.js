// Q4 – DevOps Delay: Async Timeout Race

function deployServerA() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.3) reject(new Error("Server A: Deployment failed!"));
      else resolve("Server A: Deployment successful ✔ (2s)");
    }, 2000);
  });
}

function deployServerB() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.3) reject(new Error("Server B: Deployment failed!"));
      else resolve("Server B: Deployment successful ✔ (3s)");
    }, 3000);
  });
}

// Promise.all — waits for ALL to complete (fails if any fail)
console.log("Starting deployments...\n");

Promise.all([deployServerA(), deployServerB()])
  .then((results) => {
    results.forEach((r) => console.log(r));
    console.log("\n🚀 Deployment completed for all servers.");
  })
  .catch((err) => {
    console.error("❌ Promise.all failed:", err.message);
  });

// Promise.race — resolves/rejects with whichever settles first
Promise.race([deployServerA(), deployServerB()])
  .then((fastest) => {
    console.log("\n⚡ Fastest response:", fastest);
  })
  .catch((err) => {
    console.error("❌ Promise.race failed:", err.message);
  });
