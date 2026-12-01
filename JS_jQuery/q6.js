// Q6 – Event Subscription Panel (jQuery)

$(document).ready(function () {

  let toastTimer;

  function showToast(msg, type = "success") {
    clearTimeout(toastTimer);
    // Dynamically update and insert toast message into DOM
    $("#toast").attr("class", `toast ${type}`).text(msg).fadeIn(300);
    toastTimer = setTimeout(() => $("#toast").fadeOut(400), 3000);
  }

  // ── 1 & 2. Subscribe / Unsubscribe using .on() ───────────────────────────
  // Using event delegation — works for both existing AND dynamically added topics
  // .on("click", selector, handler) = delegated event on #topic-list
  $("#topic-list").on("click", ".btn-sub", function () {
    const $topic  = $(this).closest(".topic");
    const name    = $topic.find(".topic-name").text();
    const isSubbed = $topic.hasClass("subscribed");

    if (isSubbed) {
      // ── 2. Unsubscribe — detach behaviour by switching to subscribe mode ──
      $topic.removeClass("subscribed");
      $(this).text("Subscribe").removeClass("off").addClass("on");
      showToast(`🔕 Unsubscribed from "${name}"`, "warning");
    } else {
      // ── 1. Subscribe — enable notifications ───────────────────────────────
      $topic.addClass("subscribed");
      $(this).text("Unsubscribe").removeClass("on").addClass("off");
      showToast(`🔔 Subscribed to "${name}"!`, "success");
    }
  });

  // ── 3. Add new subscription topic → dynamically attach .on() click event ──
  $("#addTopicBtn").on("click", function () {
    const name = $("#newTopicInput").val().trim();
    if (!name) return;

    // Build new topic HTML and append to list
    const $newTopic = $(`
      <div class="topic" data-topic="custom">
        <span class="topic-icon">⭐</span>
        <div class="topic-info">
          <p class="topic-name">${name}</p>
          <p class="topic-desc">Custom subscription topic.</p>
        </div>
        <div class="status-dot"></div>
        <button class="btn-sub on">Subscribe</button>
        <button class="btn-remove">✕ Remove</button>
      </div>
    `);

    // .appendTo() inserts the element at the end of #topic-list
    // Event delegation on #topic-list handles clicks automatically — no extra .on() needed
    $newTopic.appendTo("#topic-list").hide().slideDown(350);
    $("#newTopicInput").val("");
    showToast(`✅ Topic "${name}" added!`, "info");
  });

  // Also trigger add on Enter key
  $("#newTopicInput").on("keydown", function (e) {
    if (e.key === "Enter") $("#addTopicBtn").trigger("click");
  });

  // ── 4. Remove topic → detach events by removing the element entirely ──────
  // .off() would remove event handlers; removing the DOM element achieves both
  $("#topic-list").on("click", ".btn-remove", function () {
    const $topic = $(this).closest(".topic");
    const name   = $topic.find(".topic-name").text();
    // .slideUp() with callback removes element after animation (detaches events)
    $topic.slideUp(300, function () {
      $(this).remove(); // removes element + all jQuery events bound to it
    });
    showToast(`🗑️ "${name}" removed.`, "warning");
  });

});
