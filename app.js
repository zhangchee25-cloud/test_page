(function () {
  var count = 0;
  var btn = document.getElementById("btn-count");
  var display = document.getElementById("count-display");
  var hrefEl = document.getElementById("location-href");
  var vwEl = document.getElementById("viewport-w");

  function updateViewport() {
    if (vwEl) vwEl.textContent = String(window.innerWidth) + " px";
  }

  if (hrefEl) hrefEl.textContent = window.location.href;
  updateViewport();

  window.addEventListener("resize", updateViewport);

  if (btn && display) {
    btn.addEventListener("click", function () {
      count += 1;
      display.textContent = String(count);
    });
  }
})();
