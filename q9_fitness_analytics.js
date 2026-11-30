// Q9. Fitness App Analytics (Class + Array Methods + Error Handling)

class FitnessAnalytics {
  constructor(data) {
    if (!data || data.length === 0)
      throw new Error("Dataset is empty. Cannot perform analytics.");
    this.data = data;
  }

  // Users with steps > 7000
  getActiveUsers() {
    return this.data
      .filter((u) => u.steps > 7000)
      .map((u) => u.user);
  }

  // Average calories across all users
  getAverageCalories() {
    const total = this.data.reduce((acc, u) => acc + u.calories, 0);
    return (total / this.data.length).toFixed(2);
  }

  // Formatted summary string for each user
  getUserSummary() {
    return this.data.map(
      (u) => `User ${u.user}: ${u.steps} steps, ${u.calories} kcal burned.`
    );
  }
}

const workoutData = [
  { user: "A", steps: 8000,  calories: 300 },
  { user: "B", steps: 12000, calories: 500 },
  { user: "C", steps: 4000,  calories: 200 },
];

// Valid dataset
try {
  const analytics = new FitnessAnalytics(workoutData);

  console.log("Active Users (steps > 7000):", analytics.getActiveUsers());
  console.log("Average Calories:", analytics.getAverageCalories());
  console.log("User Summary:");
  analytics.getUserSummary().forEach((msg) => console.log(" -", msg));
} catch (err) {
  console.error("Analytics Error:", err.message);
}

// Empty dataset — error handling
try {
  const emptyAnalytics = new FitnessAnalytics([]);
} catch (err) {
  console.error("Analytics Error:", err.message);
}
