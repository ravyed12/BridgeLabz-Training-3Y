// Q10 – Registration Form Validation (jQuery)

$(document).ready(function () {

  // Already-registered emails — uniqueness check
  const takenEmails = ["test@test.com", "admin@site.com"];

  // ── Validation rules ──────────────────────────────────────────────────────
  const validators = {
    name: (v) => {
      if (!v.trim()) return "Name is required.";
      if (v.trim().length < 3) return "Name must be at least 3 characters.";
      return "";
    },
    email: (v) => {
      if (!v.trim()) return "Email is required.";
      if (!v.includes("@") || !v.includes(".")) return "Enter a valid email address.";
      if (takenEmails.includes(v.trim().toLowerCase())) return "This email is already registered.";
      return "";
    },
    password: (v) => {
      if (!v) return "Password is required.";
      if (v.length < 8) return "Password must be at least 8 characters.";
      return "";
    },
    confirm: (v) => {
      const pass = $("#password").val();
      if (!v) return "Please confirm your password.";
      if (v !== pass) return "Passwords do not match.";
      return "";
    },
    phone: (v) => {
      if (!v.trim()) return "Phone number is required.";
      if (!/^\d{10}$/.test(v.trim())) return "Enter a valid 10-digit number.";
      return "";
    },
  };

  // ── Helper: set field valid/invalid using jQuery .css() ──────────────────
  function setFieldState(fieldId, errorId, iconId, isValid, errorMsg) {
    if (isValid) {
      // ── 5. .css() applies green border for valid fields ──────────────────
      $(`#${fieldId}`).css({ "border-color": "#22c55e", "box-shadow": "0 0 0 3px rgba(34,197,94,0.12)" });
      $(`#${iconId}`).text("✅");
      $(`#${errorId}`).text("").removeClass("show");
    } else {
      // ── 5. .css() applies red border for invalid fields ───────────────────
      $(`#${fieldId}`).css({ "border-color": "#ef4444", "box-shadow": "0 0 0 3px rgba(239,68,68,0.12)" });
      $(`#${iconId}`).text("❌");
      $(`#${errorId}`).text("⚠ " + errorMsg).addClass("show");
    }
  }

  function resetField(fieldId, iconId, errorId) {
    $(`#${fieldId}`).css({ "border-color": "#e5e7eb", "box-shadow": "" });
    $(`#${iconId}`).text("");
    $(`#${errorId}`).removeClass("show");
  }

  // ── Password strength meter ───────────────────────────────────────────────
  function updateStrength(pass) {
    let score = 0;
    if (pass.length >= 8)       score++;
    if (/[A-Z]/.test(pass))     score++;
    if (/[0-9]/.test(pass))     score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    const levels = [
      { w: "0%",   bg: "#e5e7eb", label: "Enter a password" },
      { w: "25%",  bg: "#ef4444", label: "Weak" },
      { w: "50%",  bg: "#f59e0b", label: "Fair" },
      { w: "75%",  bg: "#6366f1", label: "Good" },
      { w: "100%", bg: "#22c55e", label: "Strong 💪" },
    ];
    const level = pass.length === 0 ? levels[0] : levels[score];
    // .css() animates the strength bar fill
    $("#strengthFill").css({ width: level.w, background: level.bg });
    $("#strengthLabel").text(level.label);
  }

  // ── 1. Live validation — errors disappear automatically on correction ──────
  // .on("input") fires on every keystroke; validates in real-time
  $("#name").on("input", function () {
    const v = $(this).val();
    if (!v) { resetField("name", "nameIcon", "nameErr"); return; }
    const err = validators.name(v);
    setFieldState("name", "nameErr", "nameIcon", !err, err);
  });

  // ── 2. Email validation + uniqueness check ────────────────────────────────
  $("#email").on("input", function () {
    const v = $(this).val();
    if (!v) { resetField("email", "emailIcon", "emailErr"); return; }
    const err = validators.email(v);
    setFieldState("email", "emailErr", "emailIcon", !err, err);
  });

  // ── 3. Password: min 8 chars + strength meter ─────────────────────────────
  $("#password").on("input", function () {
    const v = $(this).val();
    updateStrength(v);
    if (!v) { resetField("password", "passIcon", "passErr"); return; }
    const err = validators.password(v);
    setFieldState("password", "passErr", "passIcon", !err, err);
    // Re-validate confirm if already filled
    if ($("#confirm").val()) $("#confirm").trigger("input");
  });

  $("#confirm").on("input", function () {
    const v = $(this).val();
    if (!v) { resetField("confirm", "confirmIcon", "confirmErr"); return; }
    const err = validators.confirm(v);
    setFieldState("confirm", "confirmErr", "confirmIcon", !err, err);
  });

  $("#phone").on("input", function () {
    const v = $(this).val();
    if (!v) { resetField("phone", "phoneIcon", "phoneErr"); return; }
    const err = validators.phone(v);
    setFieldState("phone", "phoneErr", "phoneIcon", !err, err);
  });

  // ── Form submit handler ───────────────────────────────────────────────────
  $("#regForm").on("submit", function (e) {
    e.preventDefault(); // prevent default page reload

    const fields = [
      ["name",     "nameErr",    "nameIcon"],
      ["email",    "emailErr",   "emailIcon"],
      ["password", "passErr",    "passIcon"],
      ["confirm",  "confirmErr", "confirmIcon"],
      ["phone",    "phoneErr",   "phoneIcon"],
    ];

    let allValid = true;

    // Validate all fields on submit — highlights with red via .css()
    fields.forEach(([id, errId, iconId]) => {
      const v   = $(`#${id}`).val();
      const err = validators[id](v);
      if (err) {
        setFieldState(id, errId, iconId, false, err);
        allValid = false;
      } else {
        setFieldState(id, errId, iconId, true, "");
      }
    });

    // ── 4. Show success message if all fields are valid ───────────────────
    if (allValid) {
      const name = $("#name").val().trim();
      $("#welcomeName").text(name);
      $("#formSection").fadeOut(400, function () {
        $("#successSection").fadeIn(400);
      });
    }
  });

});
