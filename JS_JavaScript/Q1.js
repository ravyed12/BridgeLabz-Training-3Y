// Store the user's name
let userName = "Raghav";

// Get the current hour (0 to 23)
let currentHour = new Date().getHours();

// Display a greeting based on the current hour
if (currentHour < 12) {
    console.log(`Good Morning ${userName}!`);
} else if (currentHour >= 12 && currentHour <= 17) {
    console.log(`Good Afternoon ${userName}!`);
} else {
    console.log(`Good Evening ${userName}!`);
}
