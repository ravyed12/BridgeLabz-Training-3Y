// Q4 – Special Offer Banners (jQuery)

$(document).ready(function () {

  const $banners  = $(".banner");
  let rotateTimer = null;
  let currentIdx  = 0;

  // ── 1. Hide all banners ──────────────────────────────────────────────────
  // .hide() instantly sets display:none on matched elements
  $("#hideAll").on("click", function () {
    $banners.hide();
  });

  // ── 2. Show all banners ──────────────────────────────────────────────────
  // .show() restores display on matched elements
  $("#showAll").on("click", function () {
    $banners.show();
  });

  // ── 3. Slide Up/Down toggle ──────────────────────────────────────────────
  // .slideToggle(ms) alternates between slideUp and slideDown each click
  $("#slideToggle").on("click", function () {
    $banners.slideToggle(400);
  });

  // ── 4. Fade In / Fade Out toggle ─────────────────────────────────────────
  // .fadeToggle(ms) alternates between fadeIn and fadeOut each click
  $("#fadeToggle").on("click", function () {
    $banners.fadeToggle(600);
  });

  // ── 5. Auto-rotate banners every 5 seconds using fadeIn / fadeOut ─────────
  function rotateNext() {
    const $all  = $(".banner");
    const total = $all.length;

    // Hide current banner with fadeOut
    $all.eq(currentIdx).fadeOut(500, function () {
      // After fade out, advance index (wrap around)
      currentIdx = (currentIdx + 1) % total;
      // Show next banner with fadeIn
      $all.eq(currentIdx).fadeIn(500);
    });

    $("#auto-status").text(`▶ Showing banner ${currentIdx + 1} of ${total}`);
  }

  $("#autoRotate").on("click", function () {
    if (rotateTimer) return; // already running

    // Hide all except first to start clean
    $banners.hide();
    $banners.eq(0).show();
    currentIdx = 0;

    // setInterval fires rotateNext every 5 seconds
    rotateTimer = setInterval(rotateNext, 5000);
    $("#auto-status").text("▶ Auto-rotate started. Changes every 5 seconds.");
  });

  $("#stopRotate").on("click", function () {
    clearInterval(rotateTimer);
    rotateTimer = null;
    $banners.fadeIn(400); // show all again
    $("#auto-status").text("⏹ Auto-rotate stopped.");
  });

});
