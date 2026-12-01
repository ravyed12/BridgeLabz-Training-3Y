// Q3 – Interactive FAQ (jQuery)

$(document).ready(function () {

  // ── 1. Click question → toggle its answer visibility ─────────────────────
  $(".question").on("click", function () {
    const item   = $(this).closest(".faq-item"); // .closest() walks up DOM tree
    const answer = item.find(".answer");          // .find() searches descendants

    // Slide current answer; toggle active class on the item
    answer.slideToggle(300);
    item.toggleClass("active");
  });

  // ── 2. Hover → change question text colour ───────────────────────────────
  // Handled via CSS :hover, but demonstrating jQuery .hover() as well:
  $(".question").hover(
    function () { $(this).css("background", "#f5f3ff"); },  // mouseenter
    function () { $(this).css("background", "");         }  // mouseleave
  );

  // ── 3. Double-click any question → collapse ALL answers ──────────────────
  // .dblclick() shorthand for .on("dblclick", ...)
  $(".question").on("dblclick", function () {
    // .slideUp() hides all open answers
    $(".answer").slideUp(300);
    // Remove active class from all items
    $(".faq-item").removeClass("active");
  });

  // ── 4. Focus on feedback input → highlight parent question ───────────────
  // .on("focus") fires when user clicks into the input
  $(".feedback input").on("focus", function () {
    // .closest() finds nearest .faq-item ancestor; .find(".question") gets it
    $(this).closest(".faq-item").find(".question")
      .css({ "background": "#ede9fe", "color": "#6366f1" });
  });

  // ── 5. Blur from input → reset background colour ─────────────────────────
  // .on("blur") fires when input loses focus
  $(".feedback input").on("blur", function () {
    $(this).closest(".faq-item").find(".question")
      .css({ "background": "", "color": "" });
  });

});
