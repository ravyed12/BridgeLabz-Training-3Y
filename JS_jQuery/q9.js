// Q9 – Multi-jQuery Widgets (noConflict)
// $j1 = jQuery 1.12.4 | $ = jQuery 3.7.1

// ── VERSION 1 ($j1): Carousel + Active Widget Highlight ──────────────────
$j1(document).ready(function () {

  console.log("jQuery v1 ready:", $j1.fn.jquery);

  let currentSlide = 0;
  const $slides = $j1(".slide");
  const total   = $slides.length;

  // Build dot indicators
  for (let i = 0; i < total; i++) {
    $j1("<div>").addClass("dot" + (i === 0 ? " active" : ""))
      .data("index", i)
      .appendTo("#carouselDots");
  }

  function goTo(index) {
    $j1(".slide").hide().removeClass("active");
    $j1(".dot").removeClass("active");
    $j1(".slide").eq(index).fadeIn(500).addClass("active");
    $j1(".dot").eq(index).addClass("active");
    currentSlide = index;
  }

  // ── 1. Auto-rotate carousel (Version 1) ──────────────────────────────────
  setInterval(function () {
    goTo((currentSlide + 1) % total);
  }, 3000);

  // Click dot → jump to slide
  $j1("#carouselDots").on("click", ".dot", function () {
    goTo($j1(this).data("index"));
  });

  // ── 3. Highlight active widget (Version 1) ────────────────────────────────
  // .on("click") with $j1 — attaches via jQuery 1.x
  $j1(".widget").on("click", function () {
    $j1(".widget").removeClass("active-widget");
    $j1(this).addClass("active-widget"); // highlights the clicked widget
  });

});

// ── VERSION 2 ($): Modal + Tooltips ──────────────────────────────────────
$(document).ready(function () {

  console.log("jQuery v3 ready:", $.fn.jquery);

  // ── 2. Modal popup for notifications (Version 2) ─────────────────────────
  // .show() / .hide() managed by jQuery 3
  $("#showModalBtn").on("click", function () {
    $("#notifModal").fadeIn(300);
  });

  $("#closeModal").on("click", function () {
    $("#notifModal").fadeOut(300);
  });

  // Click overlay background to close
  $("#notifModal").on("click", function (e) {
    if ($(e.target).is("#notifModal")) $(this).fadeOut(300);
  });

  // ── 4. Tooltips on hover (Version 2) ─────────────────────────────────────
  $(".tip-item").hover(
    function () {
      const tipText = $(this).data("tip");
      $(this).find(".tooltip-box").text(tipText).fadeIn(200);
    },
    function () {
      $(this).find(".tooltip-box").fadeOut(150);
    }
  );

});

// ── 5. jQuery.noConflict() demonstration summary ─────────────────────────
// $j1.fn.jquery = "1.12.4"  → used for carousel and active-widget highlight
// $.fn.jquery   = "3.7.1"   → used for modal and tooltips
// Both operate simultaneously without conflict because noConflict(true)
// released $ AND jQuery from v1, allowing v3 to claim them cleanly.
