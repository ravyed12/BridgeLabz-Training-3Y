// Q1 – Welcome Page Greeting (jQuery)

$(document).ready(function () {

  const quotes = [
    "Push yourself, because no one else is going to do it for you.",
    "Great things never come from comfort zones.",
    "Dream it. Wish it. Do it.",
    "Success doesn't just find you — you have to go out and get it.",
    "The harder you work, the luckier you get.",
  ];

  // ── 1. Time-based greeting on page load ─────────────────────────────────
  const hour = new Date().getHours();
  let greeting, icon;

  if (hour < 12)       { greeting = "Good Morning! ☀️";  icon = "🌅"; }
  else if (hour < 17)  { greeting = "Good Afternoon! 🌤"; icon = "⛅"; }
  else                 { greeting = "Good Evening! 🌙";   icon = "🌙"; }

  // .text() sets text content; .attr() sets the icon
  $("#greeting").text(greeting);
  $("#timeIcon").text(icon);

  // ── 2. "Change Greeting" → show a random motivational quote ─────────────
  $("#changeGreetingBtn").on("click", function () {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

    // .fadeOut() hides smoothly, callback runs after, .fadeIn() shows again
    $("#greeting").fadeOut(300, function () {
      $(this).text("Stay Motivated! 💪").fadeIn(300);
    });

    // Show quote box with random quote
    $("#quote-box").text(`"${randomQuote}"`).slideDown(400);
  });

  // ── 3. Toggle visibility of welcome message ──────────────────────────────
  // .slideToggle() alternates between slideUp and slideDown on each click
  $("#toggleMsgBtn").on("click", function () {
    $("#welcome-msg").slideToggle(400);
    // Update button text based on current visibility
    const isVisible = $("#welcome-msg").is(":visible");
    $(this).text(isVisible ? "Hide Message" : "Show Message");
  });

  // ── 4. Alert when greeting text is clicked ───────────────────────────────
  // .on("click") attaches event handler to the greeting element
  $("#greeting").on("click", function () {
    alert(`You clicked: "${$(this).text()}"\nHave a wonderful day! 🎉`);
  });

});
