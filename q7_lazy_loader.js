// Q7 – The Lazy Loader: Promise.allSettled Practice

// Randomly reject one of the loaders to simulate failure
const failProfile  = Math.random() < 0.4;
const failPosts    = Math.random() < 0.4;
const failMessages = Math.random() < 0.4;

function loadProfile() {
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      if (failProfile) reject(new Error("Profile: Network error"));
      else resolve("Profile Loaded");
    }, 2000)
  );
}

function loadPosts() {
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      if (failPosts) reject(new Error("Posts: Server timeout"));
      else resolve("Posts Loaded");
    }, 1500)
  );
}

function loadMessages() {
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      if (failMessages) reject(new Error("Messages: Unauthorized"));
      else resolve("Messages Loaded");
    }, 1000)
  );
}

const startTime = Date.now();

// allSettled — never short-circuits; waits for ALL regardless of failures
Promise.allSettled([loadProfile(), loadPosts(), loadMessages()]).then((results) => {
  const totalTime = Date.now() - startTime;

  console.log("=== Dashboard Load Results ===\n");

  results.forEach((result, i) => {
    const labels = ["Profile", "Posts", "Messages"];
    if (result.status === "fulfilled") {
      console.log(`✅ ${labels[i]}: ${result.value}`);
    } else {
      console.log(`❌ ${labels[i]}: ${result.reason.message}`);
    }
  });

  const succeeded = results.filter((r) => r.status === "fulfilled").length;
  const failed    = results.filter((r) => r.status === "rejected").length;

  console.log(`\nSummary: ${succeeded} succeeded, ${failed} failed`);
  console.log(`⏱  Total time: ${totalTime}ms`);
});
