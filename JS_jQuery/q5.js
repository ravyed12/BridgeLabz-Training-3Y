// Q5 – Team Members Directory (jQuery)

$(document).ready(function () {

  // ── 1. Click manager → highlight all direct reports ──────────────────────
  $(".manager").on("click", function (e) {
    e.stopPropagation(); // stop dept click firing
    const reports = $(this).data("reports").split(","); // e.g. ["e2","e3","e4"]

    $(".member").removeClass("highlighted");
    // For each report id, find the matching member and highlight it
    reports.forEach((id) => {
      $(`[data-id="${id}"]`).addClass("highlighted");
    });
  });

  // ── 2. Hover on member → show contact using .next() ─────────────────────
  // .next() selects the immediately following sibling element
  $(".member").hover(
    function () {
      const info = $(this).data("contact");
      // Populate and show the .contact-info div (next sibling of text spans)
      $(this).find(".contact-info").text(info).fadeIn(200);
    },
    function () {
      $(this).find(".contact-info").fadeOut(150);
    }
  );

  // ── 3. Click dept header → highlight all members using .children() ────────
  // .children() returns direct children of the matched element
  $(".dept-header").on("click", function (e) {
    if ($(e.target).hasClass("collapse-btn")) return;
    const $teamList = $(this).siblings(".team-list"); // sibling div
    $teamList.children(".member").toggleClass("dept-hl"); // toggle on all children
  });

  // ── 4. Random employee highlight → also highlight their siblings ──────────
  // .siblings() selects all sibling elements (excluding self)
  $(".member").on("dblclick", function () {
    $(".member").removeClass("sibling-hl highlighted");
    // Highlight the clicked member
    $(this).addClass("highlighted");
    // .siblings() gets all other members in the same .team-list
    $(this).siblings(".member").addClass("sibling-hl");
  });

  // ── 5. Collapse/Expand team using .parent() and .find() ──────────────────
  // .parent() walks one level up; .find() searches all descendants
  $(".collapse-btn").on("click", function (e) {
    e.stopPropagation();
    // Go: button → .dept-header (parent) → .dept (parent) → find .team-list
    const $dept     = $(this).parent().parent();   // .dept section
    const $teamList = $dept.find(".team-list");    // .find() searches deeply
    const isHidden  = $teamList.is(":hidden");

    $teamList.slideToggle(350);
    $(this).text(isHidden ? "Collapse" : "Expand");
  });

});
