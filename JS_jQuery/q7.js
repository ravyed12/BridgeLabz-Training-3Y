// Q7 – Search Courses (jQuery)

$(document).ready(function () {

  const $courses   = $(".course");
  const total      = $courses.length;

  // Store original name text for each course (for highlight/restore)
  $courses.each(function () {
    const $name = $(this).find(".course-name");
    $(this).data("original-name", $name.text()); // cache original
  });

  // ── 1 & 2 & 3 & 4. Real-time search using .keyup() ──────────────────────
  // .keyup() fires after every key release — provides live filtering
  $("#searchInput").on("keyup", function () {
    const query   = $(this).val().trim().toLowerCase();
    let matched   = 0;

    // Show/hide clear button
    query ? $("#clearBtn").show() : $("#clearBtn").hide();

    $courses.each(function () {
      const name  = $(this).data("name").toLowerCase();
      const tags  = $(this).data("tags").toLowerCase();
      const hit   = name.includes(query) || tags.includes(query);

      if (query === "" || hit) {
        // ── 3. Show matching course ────────────────────────────────────────
        $(this).removeClass("matched").show();

        // ── 2. Highlight matched text using .css() + innerHTML replacement ─
        const original = $(this).data("original-name");
        if (query && hit) {
          $(this).addClass("matched");
          // Build a regex to wrap matched text with <mark> tags
          const re = new RegExp(`(${query})`, "gi");
          $(this).find(".course-name").html(original.replace(re, "<mark>$1</mark>"));
        } else {
          // Reset to plain text when no search
          $(this).find(".course-name").text(original);
        }
        matched++;
      } else {
        // ── 3. Hide non-matching using .hide() ────────────────────────────
        $(this).hide().removeClass("matched");
        // .css() can also be used: $(this).css("display", "none")
      }
    });

    // ── 4. Update count of matched courses dynamically ────────────────────
    if (query === "") {
      $("#matchCount").text(`Showing all ${total} courses`);
      $("#noResults").hide();
    } else {
      $("#matchCount").text(`${matched} of ${total} course${matched !== 1 ? "s" : ""} matched`);
      if (matched === 0) {
        $("#noResultsQuery").text(query);
        $("#noResults").show();
      } else {
        $("#noResults").hide();
      }
    }
  });

  // ── 5. Clear search → reset full list ────────────────────────────────────
  $("#clearBtn").on("click", function () {
    $("#searchInput").val("").trigger("keyup").focus();
    $(this).hide();
  });

});
