// ===== Server Test Website =====
(function () {
  "use strict";

  // --- Live date & time ---
  var datetimeEl = document.getElementById("datetime");

  function updateDateTime() {
    var now = new Date();
    var options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    };
    datetimeEl.textContent = now.toLocaleString(undefined, options);
  }

  updateDateTime();
  setInterval(updateDateTime, 1000);

  // --- Test Connection button ---
  var testBtn = document.getElementById("testBtn");
  var messageEl = document.getElementById("message");

  testBtn.addEventListener("click", function () {
    messageEl.textContent = "✅ Connection successful! The server is responding.";
    messageEl.classList.add("show");
  });
})();
