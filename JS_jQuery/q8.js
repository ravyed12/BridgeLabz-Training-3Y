// Q8 – Dynamic Blog Posts (jQuery)

$(document).ready(function () {

  let postCount = 5;
  const topics  = ["JavaScript","React","CSS","Node.js","Python","Design","DevOps"];

  function randomTopic() { return topics[Math.floor(Math.random() * topics.length)]; }

  function makePost(title, excerpt, label, labelClass) {
    return $(`
      <article class="post" style="display:none">
        ${label ? `<span class="post-label ${labelClass}">${label}</span>` : ""}
        <p class="post-meta">By Admin • ${new Date().toLocaleDateString("en-IN",{month:"short",day:"numeric",year:"numeric"})}</p>
        <h2 class="post-title">${title}</h2>
        <p class="post-excerpt">${excerpt}</p>
        <div class="post-tags"><span class="ptag">${randomTopic()}</span></div>
      </article>
    `);
  }

  // ── 1. Append a new post at the bottom ───────────────────────────────────
  // .append() / .appendTo() inserts content at end of matched elements
  $("#appendBtn").on("click", function () {
    postCount++;
    const $post = makePost(
      `New Blog Post #${postCount}`,
      "This is a freshly added blog post via jQuery .append(). The content loads dynamically without a page reload.",
      "NEW", "label-new"
    );
    // .append() places $post as the last child of #post-list
    $post.appendTo("#post-list").slideDown(400);
  });

  // ── 2. Prepend a featured post at the top ────────────────────────────────
  // .prepend() inserts content as the FIRST child
  $("#prependBtn").on("click", function () {
    postCount++;
    const $post = makePost(
      `⭐ Featured: Top Post #${postCount}`,
      "This featured post was prepended to the top using jQuery .prepend(). It takes priority in the reading order.",
      "FEATURED", "label-featured"
    );
    $post.addClass("featured");
    // .prepend() places $post as first child of #post-list
    $("#post-list").prepend($post);
    $post.slideDown(400);
  });

  // ── 3. Remove the last post ───────────────────────────────────────────────
  // .last() selects the last matched element; .remove() deletes it from DOM
  $("#removeBtn").on("click", function () {
    const $last = $("#post-list article.post").last();
    if ($last.length) {
      $last.slideUp(350, function () { $(this).remove(); });
    } else {
      alert("No posts left to remove!");
    }
  });

  // ── 4. Add tags using .before() / .after() ───────────────────────────────
  // .before() inserts content BEFORE each matched element
  // .after()  inserts content AFTER  each matched element
  $("#tagsBtn").on("click", function () {
    const tag1 = randomTopic();
    const tag2 = randomTopic();

    // Add a "TAGGED" label before the first post's title
    if (!$("#post-list .post-title").first().prev(".inline-tag").length) {
      $("#post-list .post-title").first()
        .before(`<p class="inline-tag" style="font-size:0.72rem;color:#6366f1;font-weight:700;margin-bottom:4px">🏷 Editor's Pick</p>`);
    }

    // Add a trending tag after the last post's excerpt using .after()
    $("#post-list .post-excerpt").last()
      .after(`<p style="font-size:0.75rem;color:#9ca3af;margin-top:6px">📌 Tagged: <strong>${tag1}</strong> · <strong>${tag2}</strong></p>`);
  });

  // ── 5. Highlight posts containing a keyword ───────────────────────────────
  $("#hlBtn").on("click", function () {
    const kw = $("#kwInput").val().trim().toLowerCase();
    if (!kw) return;

    $(".post").each(function () {
      const text = $(this).find(".post-title, .post-excerpt").text().toLowerCase();
      if (text.includes(kw)) {
        // .css() applies inline styles for matched posts
        $(this).addClass("highlighted");
      } else {
        $(this).removeClass("highlighted");
      }
    });
  });

  $("#clearHlBtn").on("click", function () {
    $(".post").removeClass("highlighted");
    $("#kwInput").val("");
  });

});
