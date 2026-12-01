// Q2 – Product Highlight (jQuery)

$(document).ready(function () {

  // ── 1. Click on a product → toggle highlight (border + background) ───────
  // .on("click") with event delegation — avoids fav-btn triggering card click
  $(".product").on("click", function (e) {
    if ($(e.target).hasClass("fav-btn")) return; // ignore fav button clicks

    // .toggleClass() adds "highlighted" if absent, removes if present
    $(this).toggleClass("highlighted");
  });

  // ── 2. Hover → show / hide additional product details ───────────────────
  // .hover(enterFn, leaveFn) shorthand for mouseenter + mouseleave
  $(".product").hover(
    function () {
      // Fill .details div from data attribute and show it
      const info = $(this).data("details"); // reads data-details attribute
      $(this).find(".details").text("ℹ️ " + info).slideDown(250);
    },
    function () {
      $(this).find(".details").slideUp(200);
    }
  );

  // ── 3. Favourite icon → toggle "selected" class and swap icon ───────────
  // .stopPropagation() prevents the click from bubbling to the product card
  $(".fav-btn").on("click", function (e) {
    e.stopPropagation();
    $(this).toggleClass("selected");
    // .is() checks if class is currently applied after toggle
    $(this).text($(this).hasClass("selected") ? "❤️" : "🤍");
  });

  // ── 4. Attribute selector → add extra style to discounted products ────────
  // $("[data-discount='true']") selects elements by attribute value
  $(".product[data-discount='true']").css({
    "box-shadow": "0 0 0 2px #22c55e44",
  });

  // ── 5. Alert if out-of-stock product is clicked ──────────────────────────
  // .data("stock") reads the data-stock attribute value
  $(".product[data-stock='out']").on("click", function (e) {
    if ($(e.target).hasClass("fav-btn")) return;
    const name = $(this).find(".product-name").text();
    alert(`⚠️ "${name}" is currently out of stock!\nJoin the waitlist to get notified.`);
  });

});
